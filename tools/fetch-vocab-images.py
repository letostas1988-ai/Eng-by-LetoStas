#!/usr/bin/env python3
"""
Автоматический загрузчик, фильтр и упаковщик иллюстраций для карточек словаря.
Поддерживает:
  1) Pexels API (если задан PEXELS_API_KEY в окружении или .env)
  2) Pixabay API (если задан PIXABAY_API_KEY в окружении или .env)
  3) Wikimedia Commons Search API (работает бесплатно БЕЗ ключей)

Для каждого слова из батча:
  - Отсеивает мелкие (<1000px), вертикальные, схемы/карты/картины/сканы/анатомию
  - Проверяет наличие ключевых слов-якорей (must) в заголовке/описании кадра
  - Сжимает и кропает по центру в 640x340 WebP (~20-35 КБ) -> vocab/img/<id>.webp
  - Если подходящего кадра нет или стоит force_ai=true -> помечает слово флагом needs_ai
  - Собирает единый контакт-лист батча (contact-sheet.jpg) для визуальной проверки за 1 взгляд
"""
import concurrent.futures
import io
import json
import os
import re
import sys
import threading
import time
import urllib.parse
import urllib.request
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parent.parent
IMG_DIR = ROOT / "vocab" / "img"
REPORT_DIR = ROOT / "tools" / "batches"
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) EngByLetoStasVocab/3.1"

TARGET_W, TARGET_H = 640, 340

BANNED_RE = re.compile(
    r"(diagram|chart|graph|map\b|mapa|karte|logo|icon|coat[ _]of[ _]arms|blason|wappen|"
    r"herbarium|gravestone|tombstone|cemetery|grave|plaque|memorial|monument|statue|sculpture|"
    r"stamp|postage|banknote|coin\b|scan\b|scanned|page[ _]\d|manuscript|document|certificate|"
    r"signature|autograph|newspaper|patent|anatomy|surgery|surgical|dissection|pathology|autopsy|"
    r"specimen|taxonomy|holotype|painting[ _]by|oil[ _]on[ _]canvas|watercolor|engraving|"
    r"lithograph|etching|woodcut|sketch|caricature|cartoon|screenshot|flag[ _]of|"
    r"capsule|pills?\b|walmart|bale|rickshaw|flower[ _]pots?|"
    r"nude|naked|nudist|nudism|erotic|topless|nsfw|fetish|porn|sex\b)",
    re.IGNORECASE,
)


def load_dotenv():
    env_path = ROOT / ".env"
    if env_path.exists():
        for line in env_path.read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if line and not line.startswith("#") and "=" in line:
                k, v = line.split("=", 1)
                os.environ.setdefault(k.strip(), v.strip().strip('"').strip("'"))


def http_get_json(url, headers=None, retries=3):
    hdrs = {"User-Agent": UA}
    if headers:
        hdrs.update(headers)
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers=hdrs)
            with urllib.request.urlopen(req, timeout=12) as resp:
                return json.loads(resp.read().decode("utf-8"))
        except Exception as e:
            if attempt == retries - 1:
                return None
            time.sleep(1.8 * (attempt + 1))
    return None


def download_bytes(url, retries=4):
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Referer": "https://pixabay.com/"})
            with urllib.request.urlopen(req, timeout=15) as resp:
                return resp.read()
        except Exception:
            if attempt == retries - 1:
                return None
            time.sleep(1.5 * (attempt + 1))
    return None


def search_pexels(query, api_key):
    url = (
        "https://api.pexels.com/v1/search?orientation=landscape&per_page=8&query="
        + urllib.parse.quote(query)
    )
    data = http_get_json(url, headers={"Authorization": api_key})
    if not data:
        return []
    out = []
    for p in data.get("photos", []):
        w, h = p.get("width", 0), p.get("height", 0)
        alt = p.get("alt") or ""
        src = (p.get("src") or {}).get("large") or (p.get("src") or {}).get("medium")
        if src:
            out.append({"title": alt, "desc": alt, "w": w, "h": h, "url": src, "source": "pexels"})
    return out


def search_unsplash(query, access_key):
    url = (
        "https://api.unsplash.com/search/photos?orientation=landscape&per_page=8&query="
        + urllib.parse.quote(query)
    )
    data = http_get_json(url, headers={"Authorization": f"Client-ID {access_key}"})
    if not data:
        return []
    out = []
    for p in data.get("results", []):
        w, h = p.get("width", 0), p.get("height", 0)
        alt = " ".join(filter(None, [p.get("alt_description"), p.get("description")]))
        src = (p.get("urls") or {}).get("regular") or (p.get("urls") or {}).get("small")
        if src:
            out.append({"title": alt or query, "desc": alt, "w": w, "h": h, "url": src, "dedup_key": f"unsplash:{p.get('id')}", "source": "unsplash"})
    return out


def search_pixabay(query, api_key):
    url = (
        f"https://pixabay.com/api/?key={urllib.parse.quote(api_key)}"
        f"&q={urllib.parse.quote(query)}&image_type=photo&orientation=horizontal"
        f"&min_width=1000&safesearch=true&per_page=10"
    )
    data = http_get_json(url)
    if not data:
        return []
    out = []
    for h in data.get("hits", []):
        tags = h.get("tags") or ""
        src = h.get("webformatURL") or h.get("largeImageURL")
        alt_src = h.get("largeImageURL") or h.get("previewURL")
        if src:
            out.append({
                "title": tags,
                "desc": tags,
                "w": h.get("imageWidth", 0),
                "h": h.get("imageHeight", 0),
                "url": src,
                "alt_url": alt_src,
                "dedup_key": f"pixabay:{h.get('id')}",
                "source": "pixabay",
            })
    return out


def search_commons(query):
    q_full = f"filetype:bitmap {query} -svg -diagram -map -chart -logo -coat"
    params = {
        "action": "query",
        "generator": "search",
        "gsrnamespace": "6",
        "gsrlimit": "12",
        "gsrsearch": q_full,
        "prop": "imageinfo",
        "iiprop": "url|size|mime|extmetadata",
        "iiurlwidth": "960",
        "format": "json",
    }
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    data = http_get_json(url)
    if not data:
        return []
    pages = sorted((data.get("query") or {}).get("pages", {}).values(), key=lambda x: x.get("index", 999))
    out = []
    for p in pages:
        ii = (p.get("imageinfo") or [{}])[0]
        if ii.get("mime") != "image/jpeg":
            continue
        title = (p.get("title") or "").replace("File:", "").replace("_", " ")
        ext = ii.get("extmetadata") or {}
        desc_raw = (ext.get("ImageDescription") or {}).get("value") or ""
        cats_raw = (ext.get("Categories") or {}).get("value") or ""
        desc = re.sub(r"<[^>]+>", " ", desc_raw) + " " + cats_raw
        thumb = ii.get("thumburl") or ii.get("url")
        if thumb:
            out.append({
                "title": title,
                "desc": desc[:500],
                "w": ii.get("width", 0),
                "h": ii.get("height", 0),
                "url": thumb,
                "source": "commons",
                "rank_idx": p.get("index", 10),
            })
    return out


def pick_best_candidate(item, used_urls):
    pexels_key = os.environ.get("PEXELS_API_KEY", "").strip()
    unsplash_key = os.environ.get("UNSPLASH_ACCESS_KEY", "").strip()
    pixabay_key = os.environ.get("PIXABAY_API_KEY", "").strip()
    must_terms = [m.lower() for m in item.get("must", [])]

    candidates = []
    # 1) Сначала Pixabay (6000 запросов/час бесплатно — основной безлимитный поток)
    for q in item.get("queries", []):
        if pexels_key:
            candidates.extend(search_pexels(q, pexels_key))
        if pixabay_key:
            candidates.extend(search_pixabay(q, pixabay_key))

    # 2) Бережём лимит Unsplash (50 запр./час): зовём его только если Pixabay не дал кандидатов с якорем
    must_ok = any(
        (not must_terms or any(m in f"{c['title']} {c['desc']}".lower() for m in must_terms))
        and c["w"] >= 1000 and c["w"] > c["h"]
        for c in candidates
    )
    if not must_ok and unsplash_key:
        for q in item.get("queries", [])[:1]:
            candidates.extend(search_unsplash(q, unsplash_key))

    # 3) Резерв: Wikimedia Commons, если оба стока пусты
    if not candidates:
        for q in item.get("queries", [])[:1]:
            candidates.extend(search_commons(q))

    q_words = set(
        w.lower()
        for q in item.get("queries", [])
        for w in re.findall(r"[a-zA-Z]{3,}", q)
    )

    best = None
    best_score = -999.0

    for c in candidates:
        u = c["url"]
        dkey = c.get("dedup_key") or u
        tkey = "title:" + (c.get("title") or "")[:55].strip().lower()
        if u in used_urls or dkey in used_urls or (len(tkey) > 12 and tkey in used_urls):
            continue
        w, h = c["w"], c["h"]
        if w < 1000 or h < 550:
            continue
        ratio = w / max(h, 1)
        if ratio < 1.15 or ratio > 2.45:
            continue
        blob = f"{c['title']} {c['desc']}"
        if BANNED_RE.search(blob):
            continue
        blob_low = blob.lower()
        if must_terms and not any(m in blob_low for m in must_terms):
            continue

        # Оценка релевантности и качества
        score = 0.0
        if c["source"] in ("pexels", "pixabay", "unsplash"):
            score += 25.0
        if "unsplash" in blob_low or "pexels" in blob_low or "pixabay" in blob_low:
            score += 14.0
        for qw in q_words:
            if qw in c["title"].lower():
                score += 6.0
            elif qw in blob_low:
                score += 2.5
        # Бонус за высокое разрешение и близкий к карточке (1.88) формат
        if w >= 2400:
            score += 5.0
        elif w >= 1600:
            score += 2.5
        score -= abs(ratio - 1.85) * 4.0
        score -= c.get("rank_idx", 1) * 0.4

        # Штраф за слишком длинные музейные/архивные названия с датами 18xx/190x..197x
        if re.search(r"\b(17\d\d|18\d\d|19[0-8]\d)\b", c["title"]):
            score -= 18.0

        if score > best_score:
            best_score = score
            best = (score, c)

    if best and best[0] >= 4.0:
        return best[1], round(best[0], 1)
    return None, 0.0


def get_ahash(img):
    g = img.convert("L").resize((12, 8))
    px = list(g.tobytes())
    avg = sum(px) / len(px)
    return "".join("1" if x > avg else "0" for x in px)


def save_cropped_webp(raw_bytes, dest_path):
    img = Image.open(io.BytesIO(raw_bytes))
    img = ImageOps.exif_transpose(img).convert("RGB")
    fitted = ImageOps.fit(img, (TARGET_W, TARGET_H), method=Image.Resampling.LANCZOS, centering=(0.5, 0.45))
    dest_path.parent.mkdir(parents=True, exist_ok=True)
    fitted.save(dest_path, format="WEBP", quality=82, method=6)
    return fitted


def build_contact_sheet(results, out_path):
    cols = 5
    rows = (len(results) + cols - 1) // cols
    cell_w, cell_h = 250, 172
    img_h = 126
    sheet = Image.new("RGB", (cols * cell_w, rows * cell_h), (15, 23, 42))
    draw = ImageDraw.Draw(sheet)

    try:
        font_b = ImageFont.truetype("arialbd.ttf", 14)
        font_s = ImageFont.truetype("arial.ttf", 11)
    except Exception:
        font_b = ImageFont.load_default()
        font_s = font_b

    for idx, r in enumerate(results):
        cx = (idx % cols) * cell_w
        cy = (idx // cols) * cell_h
        pad = 5
        box_w = cell_w - pad * 2

        local_file = ROOT / r["local_path"] if r.get("local_path") else None
        if local_file and local_file.exists():
            im = Image.open(local_file).convert("RGB")
            thumb = ImageOps.fit(im, (box_w, img_h), method=Image.Resampling.LANCZOS)
            sheet.paste(thumb, (cx + pad, cy + pad))
        else:
            draw.rectangle([cx + pad, cy + pad, cx + pad + box_w, cy + pad + img_h], fill=(127, 29, 29))
            draw.text((cx + 72, cy + 56), "NEEDS AI", fill=(254, 202, 202), font=font_b)

        label = f"#{r['rank']} {r['word']} ({r['ru']})"[:30]
        sub = (r.get("matched_title") or r.get("ex1") or "")[:36]
        color = (165, 243, 252) if r["status"] == "ok" else (252, 165, 165)
        draw.text((cx + pad, cy + img_h + 7), label, fill=color, font=font_b)
        draw.text((cx + pad, cy + img_h + 24), sub, fill=(148, 163, 184), font=font_s)

    out_path.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(out_path, format="JPEG", quality=84)


def process_one(item, used_urls, lock):
    wid = item["id"]
    dest = IMG_DIR / f"{wid}.webp"

    if item.get("force_ai"):
        print(f"[AI-FLAG] #{item['rank']:02d} {item['word']:<8} -> flagged for AI generator", flush=True)
        return {
            **item,
            "status": "needs_ai",
            "reason": "force_ai (abstract/negation)",
            "local_path": f"vocab/img/{wid}.webp" if dest.exists() else None,
        }

    if dest.exists() and "--refresh" not in sys.argv:
        kb = round(dest.stat().st_size / 1024, 1)
        return {
            **item,
            "status": "ok",
            "score": 99.0,
            "source": "cached",
            "matched_title": item.get("matched_title", f"{wid}.webp (cached)"),
            "size_kb": kb,
            "local_path": f"vocab/img/{wid}.webp",
        }

    with lock:
        snap_used = set(used_urls)
    cand, score = pick_best_candidate(item, snap_used)
    if not cand:
        print(f"[MISS->AI] #{item['rank']:02d} {item['word']:<8} -> no clean stock match, flagged needs_ai", flush=True)
        return {
            **item,
            "status": "needs_ai",
            "reason": "no stock photo passed filter",
            "local_path": None,
        }

    with lock:
        dkey = cand.get("dedup_key") or cand["url"]
        tkey = "title:" + (cand.get("title") or "")[:55].strip().lower()
        if cand["url"] in used_urls or dkey in used_urls or (len(tkey) > 12 and tkey in used_urls):
            snap_used = set(used_urls)
            cand = None
        else:
            used_urls.update([cand["url"], dkey, tkey])

    if not cand:
        cand, score = pick_best_candidate(item, snap_used)
        if not cand:
            return {**item, "status": "needs_ai", "reason": "duplicate collision", "local_path": None}
        with lock:
            dkey = cand.get("dedup_key") or cand["url"]
            tkey = "title:" + (cand.get("title") or "")[:55].strip().lower()
            used_urls.update([cand["url"], dkey, tkey])

    raw = download_bytes(cand["url"])
    if not raw and cand.get("alt_url"):
        raw = download_bytes(cand["alt_url"])
    if not raw:
        print(f"[DL-ERR]   #{item['rank']:02d} {item['word']:<8} -> download failed, flagged needs_ai", flush=True)
        return {
            **item,
            "status": "needs_ai",
            "reason": "download error",
            "local_path": None,
        }

    try:
        im = ImageOps.exif_transpose(Image.open(io.BytesIO(raw))).convert("RGB")
        fitted = ImageOps.fit(im, (TARGET_W, TARGET_H), method=Image.Resampling.LANCZOS, centering=(0.5, 0.45))
        ah = "ahash:" + get_ahash(fitted)
        with lock:
            if ah in used_urls:
                snap_used = set(used_urls)
                fitted = None
            else:
                used_urls.add(ah)
        if fitted is None:
            return {**item, "status": "needs_ai", "reason": "pixel duplicate collision", "local_path": None}
        dest.parent.mkdir(parents=True, exist_ok=True)
        fitted.save(dest, format="WEBP", quality=82, method=6)
        kb = round(dest.stat().st_size / 1024, 1)
        print(f"[OK {score:4.1f}] #{item['rank']:02d} {item['word']:<8} -> {kb:4.1f} KB | {cand['title'][:58]}", flush=True)
        return {
            **item,
            "status": "ok",
            "score": score,
            "source": cand["source"],
            "matched_title": cand["title"],
            "size_kb": kb,
            "local_path": f"vocab/img/{wid}.webp",
        }
    except Exception as e:
        return {
            **item,
            "status": "needs_ai",
            "reason": f"image decode error: {e}",
            "local_path": None,
        }


def main():
    load_dotenv()
    batch_file = Path(sys.argv[1]) if len(sys.argv) > 1 else REPORT_DIR / "batch-r01-01.json"
    items = json.loads(batch_file.read_text(encoding="utf-8"))
    IMG_DIR.mkdir(parents=True, exist_ok=True)

    used_file = REPORT_DIR / "used-media-ids.json"
    used_urls = set()
    if used_file.exists():
        try:
            used_urls.update(json.loads(used_file.read_text(encoding="utf-8")))
        except Exception:
            pass
    for rep in REPORT_DIR.glob("*-report.json"):
        try:
            rdata = json.loads(rep.read_text(encoding="utf-8"))
            for it in rdata.get("items", []):
                mt = (it.get("matched_title") or "")[:55].strip().lower()
                if len(mt) > 6 and "(cached)" not in mt:
                    used_urls.add("title:" + mt)
        except Exception:
            pass
    for existing_webp in IMG_DIR.glob("*.webp"):
        try:
            used_urls.add("ahash:" + get_ahash(Image.open(existing_webp)))
        except Exception:
            pass
    lock = threading.Lock()

    t0 = time.time()
    with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
        results = list(pool.map(lambda it: process_one(it, used_urls, lock), items))

    try:
        used_file.write_text(json.dumps(sorted(used_urls), ensure_ascii=False, indent=2), encoding="utf-8")
    except Exception:
        pass

    ok_count = sum(1 for r in results if r["status"] == "ok")
    ai_count = len(results) - ok_count
    elapsed = round(time.time() - t0, 1)
    report_path = batch_file.with_name(batch_file.stem + "-report.json")
    sheet_path = batch_file.with_name(batch_file.stem + "-sheet.jpg")

    build_contact_sheet(results, sheet_path)
    report_path.write_text(
        json.dumps({"ok": ok_count, "needs_ai": ai_count, "elapsed_sec": elapsed, "items": results}, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    print(f"\nDone in {elapsed}s: {ok_count} stock photos saved, {ai_count} flagged needs_ai.", flush=True)
    print(f"Contact sheet: {sheet_path}", flush=True)
    print(f"Report:        {report_path}", flush=True)


if __name__ == "__main__":
    main()
