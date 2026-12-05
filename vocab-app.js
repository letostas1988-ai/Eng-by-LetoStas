// Независимый модульный словарь American English (до 5000 слов / 50 диапазонов по 100 с ленивой загрузкой чанков)
(function () {
  const META = window.VOCAB_META || { maxRanges: 50, rangeSize: 100 };
  const STORAGE_KEY = "eng_vocab_state_v1";
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // Настройка ссылки возврата на исходный урок
  const params = new URLSearchParams(window.location.search);
  const fromPage = params.get("from");
  const backLink = $("backToLessonLink");
  if (backLink && fromPage && /^(index|index-middle)\.html$/.test(fromPage)) {
    backLink.href = fromPage;
  }

  let toastTimer;
  function toast(msg) {
    const t = $("toast");
    if (!t) return;
    t.textContent = msg; t.classList.remove("hidden");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.add("hidden"), 2200);
  }

  // Только American English (en-US)
  function speakUS(text) {
    if (!("speechSynthesis" in window)) { toast("Озвучка не поддерживается в этом браузере"); return; }
    speechSynthesis.cancel();
    const voices = speechSynthesis.getVoices().filter((v) => /^en([-_]|$)/i.test(v.lang));
    const score = (v) => (/en[-_]US/i.test(v.lang) ? 10 : 0) + (/natural|online/i.test(v.name) ? 4 : 0) + (/google|microsoft/i.test(v.name) ? 2 : 0);
    const voice = voices.sort((a, b) => score(b) - score(a))[0];
    if (!voice) { toast("В системе нет английского голоса."); return; }
    const u = new SpeechSynthesisUtterance(text); u.voice = voice; u.lang = "en-US"; u.rate = 0.88;
    speechSynthesis.speak(u);
  }
  if ("speechSynthesis" in window) speechSynthesis.getVoices();

  // Индекс всех слов (для мгновенного поиска и 5-колоночной сетки)
  const indexWords = (window.VOCAB_INDEX || []).map((r) => ({
    rank: r[0], w: r[1], id: r[1].toLowerCase(), ru: r[2],
    range: Math.floor((r[0] - 1) / META.rangeSize)
  })).sort((a, b) => a.rank - b.rank);

  // Динамическая ленивая подгрузка чанка vocab/rXX.js (работает и на GitHub Pages, и локально!)
  window.VOCAB_CHUNKS = window.VOCAB_CHUNKS || {};
  const loadingChunks = {};
  function loadRangeChunk(rangeIdx) {
    const num = rangeIdx + 1;
    if (window.VOCAB_CHUNKS[num]) return Promise.resolve(window.VOCAB_CHUNKS[num]);
    if (loadingChunks[num]) return loadingChunks[num];
    const file = `vocab/r${String(num).padStart(2, "0")}.js`;
    loadingChunks[num] = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = file;
      s.onload = () => resolve(window.VOCAB_CHUNKS[num] || []);
      s.onerror = () => reject(new Error("Failed to load " + file));
      document.head.appendChild(s);
    });
    return loadingChunks[num];
  }

  const state = { status: {}, notes: {}, range: 0, filter: "all", selectedId: null };
  try { Object.assign(state, JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}")); } catch (e) {}
  const save = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {} };

  const getStatus = (id) => state.status[id] || "new";
  const setStatus = (id, st) => {
    if (st === "new") delete state.status[id]; else state.status[id] = st;
    save();
  };

  let openWord = null; // полный объект карточки
  let activeSlide = 0;
  let searchQuery = "";

  // Анимации Звезды и Хеллоуинской Тыквы
  let starFlashing = false, starTimer = null;
  let pumpkinPose = "sway", pumpkinSmoking = false, pumpkinWindX = 28;
  let smokeTimer = null, pantTimer = null, poseTimer = null;
  const IDLE_POSES = ["sway", "sit"];

  function startPoseLoop() {
    if (poseTimer) return;
    poseTimer = setInterval(() => {
      if (pumpkinSmoking || pumpkinPose === "pant" || openWord) return;
      pumpkinPose = IDLE_POSES[(IDLE_POSES.indexOf(pumpkinPose) + 1) % IDLE_POSES.length];
      refreshPumpkinOnly();
    }, 5500);
  }

  function refreshStarOnly() {
    const slot = $("kmStarSlot");
    if (slot && window.VocabIcons) slot.innerHTML = window.VocabIcons.softStarSvg(starFlashing);
  }
  function refreshPumpkinOnly() {
    const slot = $("kmPumpkinSlot");
    if (slot && window.VocabIcons) slot.innerHTML = window.VocabIcons.pumpkinSvg(pumpkinPose, pumpkinSmoking, pumpkinWindX);
  }

  function highlightWord(sentence, word) {
    const base = word.toLowerCase().replace(/[^a-z]/g, "");
    if (!base) return esc(sentence);
    const stem = base.length > 4 && base.endsWith("y") ? base.slice(0, -1) + "(?:y|ies|ied)" :
      base.length > 3 && base.endsWith("e") ? base.slice(0, -1) + "(?:e|es|ed|ing)" :
      base + "(?:s|es|ed|ing)?";
    return esc(sentence).replace(new RegExp(`\\b(${stem})\\b`, "gi"), '<span class="vc-hl">$1</span>');
  }

  function wordsInRange(rangeIdx) { return indexWords.filter((w) => w.range === rangeIdx); }
  function populatedRanges() {
    const map = {};
    indexWords.forEach((w) => { map[w.range] = (map[w.range] || 0) + 1; });
    return map;
  }

  function buildMinimapHtml(rangeIdx, currentWordId) {
    const listAll = wordsInRange(rangeIdx);
    const bySlot = {};
    listAll.forEach((w) => { bySlot[(w.rank - 1) % META.rangeSize] = w; });
    let html = "";
    for (let i = 0; i < META.rangeSize; i++) {
      const w = bySlot[i];
      if (!w) html += `<span class="km-cell empty"></span>`;
      else {
        const st = getStatus(w.id);
        const cur = currentWordId === w.id ? " current" : "";
        html += `<button type="button" class="km-cell ${st}${cur}" data-open="${esc(w.id)}" title="${esc(w.w)}"></button>`;
      }
    }
    return html;
  }

  function render() {
    const host = $("vocabView");
    if (!host) return;
    if (openWord) renderCard(host, openWord);
    else renderMap(host);
  }

  // ---------- Экран 1: Список Слов (5 столбиков, без заголовка, Тыква слева, Поиск в центре, Звезда справа) ----------
  function renderMap(host) {
    startPoseLoop();
    const counts = populatedRanges();
    if (!counts[state.range]) {
      const firstPop = Object.keys(counts).map(Number).sort((a, b) => a - b)[0];
      if (firstPop !== undefined) state.range = firstPop;
    }
    const listAll = wordsInRange(state.range);
    const list = listAll.filter((w) => state.filter === "all" || getStatus(w.id) === state.filter);
    const knownTotal = Object.values(state.status).filter((s) => s === "known").length;
    const learningTotal = Object.values(state.status).filter((s) => s === "learning").length;
    const rStart = state.range * META.rangeSize + 1;
    const rEnd = (state.range + 1) * META.rangeSize;

    let rangeOpts = "";
    for (let i = 0; i < META.maxRanges; i++) {
      const s = i * META.rangeSize + 1, e = (i + 1) * META.rangeSize;
      const c = counts[i] || 0;
      const label = c ? `Range ${s} - ${e} (${c})` : `Range ${s} - ${e}`;
      rangeOpts += `<option value="${i}" ${i === state.range ? "selected" : ""} ${c ? "" : "disabled"}>${label}</option>`;
    }

    const starHtml = window.VocabIcons ? window.VocabIcons.softStarSvg(starFlashing) : "★";
    const pumpHtml = window.VocabIcons ? window.VocabIcons.pumpkinSvg(pumpkinPose, pumpkinSmoking, pumpkinWindX) : "🎃";

    const q = searchQuery.trim().toLowerCase();
    let searchResHtml = "";
    if (q) {
      const hits = indexWords.filter((w) => w.id.includes(q) || w.ru.toLowerCase().includes(q));
      if (hits.length) {
        searchResHtml = `<div class="km-search-results">${hits.slice(0, 15).map((w) => {
          const st = getStatus(w.id);
          const rs = w.range * META.rangeSize + 1, re = (w.range + 1) * META.rangeSize;
          return `<button type="button" class="km-search-hit ${st}" data-open="${esc(w.id)}">
            <span class="km-hit-word">${esc(w.w)}</span>
            <span class="km-hit-range">${rs}–${re}</span>
          </button>`;
        }).join("")}</div>`;
      } else {
        searchResHtml = `<div class="km-search-empty">Слово «${esc(searchQuery.trim())}» пока не добавлено в словарь</div>`;
      }
    }

    host.innerHTML = `
      <div class="km-shell">
        <div class="km-hero-header">
          <div class="km-mascot-box km-mascot-left" title="Не выучено слов">
            <span id="kmPumpkinSlot" class="km-mascot-slot">${pumpHtml}</span>
            <span class="km-mascot-count learning">${learningTotal}</span>
          </div>

          <div class="km-center-search">
            <div class="km-search-pill">
              <span class="km-search-ico">🔍</span>
              <input type="search" id="kmSearchInput" class="km-search-input" placeholder="Поиск слова..." value="${esc(searchQuery)}" autocomplete="off" />
              ${q ? `<button type="button" id="kmSearchClear" class="km-search-clear" title="Очистить">✕</button>` : ""}
            </div>
            <select id="kmFilter" class="km-filter-sel" aria-label="Фильтр">
              <option value="all" ${state.filter === "all" ? "selected" : ""}>Все (${listAll.length})</option>
              <option value="known" ${state.filter === "known" ? "selected" : ""}>Выучил</option>
              <option value="learning" ${state.filter === "learning" ? "selected" : ""}>Не выучил</option>
              <option value="new" ${state.filter === "new" ? "selected" : ""}>Ещё не учил</option>
            </select>
          </div>

          <div class="km-mascot-box km-mascot-right" title="Выучено слов">
            <span class="km-mascot-count known">${knownTotal}</span>
            <span id="kmStarSlot" class="km-mascot-slot">${starHtml}</span>
          </div>
        </div>

        ${searchResHtml}

        <div class="km-grid km-grid-5">
          ${list.length ? list.map((w) => {
            const st = getStatus(w.id);
            const cur = state.selectedId === w.id ? " is-selected" : "";
            return `<button type="button" class="km-tile ${st}${cur}" data-word="${esc(w.id)}">
              <span class="km-tile-word">${esc(w.w)}</span>
              <span class="km-hold-bar"></span>
            </button>`;
          }).join("") : `<div class="km-empty">Нет слов по выбранному фильтру (${rStart}–${rEnd}).</div>`}
        </div>

        <div class="km-bottom">
          <div class="km-range-bar">
            <button type="button" class="km-range-nav" id="kmPrevRange" title="Предыдущий диапазон">‹</button>
            <select id="kmRangeSel" class="km-range-sel" aria-label="Диапазон слов">${rangeOpts}</select>
            <button type="button" class="km-range-nav" id="kmNextRange" title="Следующий диапазон">›</button>
          </div>
          <div class="km-minimap" aria-label="Мини-карта диапазона ${rStart}-${rEnd}">${buildMinimapHtml(state.range, state.selectedId)}</div>
        </div>
      </div>`;

    $("kmFilter").onchange = (e) => { state.filter = e.target.value; save(); render(); };
    $("kmRangeSel").onchange = (e) => { state.range = +e.target.value; save(); render(); };

    const sInp = $("kmSearchInput");
    if (sInp) {
      sInp.oninput = (e) => {
        searchQuery = e.target.value;
        const pos = sInp.selectionStart;
        render();
        const again = $("kmSearchInput");
        if (again) { again.focus(); again.setSelectionRange(pos, pos); }
      };
    }
    const sClr = $("kmSearchClear");
    if (sClr) sClr.onclick = () => { searchQuery = ""; render(); $("kmSearchInput")?.focus(); };

    const popList = Object.keys(counts).map(Number).sort((a, b) => a - b);
    const curPopIdx = popList.indexOf(state.range);
    $("kmPrevRange").disabled = curPopIdx <= 0;
    $("kmNextRange").disabled = curPopIdx >= popList.length - 1;
    $("kmPrevRange").onclick = () => { if (curPopIdx > 0) { state.range = popList[curPopIdx - 1]; save(); render(); } };
    $("kmNextRange").onclick = () => { if (curPopIdx < popList.length - 1) { state.range = popList[curPopIdx + 1]; save(); render(); } };

    // Короткий ЛКМ = цикл цветов; зажатие > 1 сек = открыть Карточку Слова
    host.querySelectorAll(".km-tile[data-word]").forEach((tile) => {
      const id = tile.dataset.word;
      let holdTimer = null, openedByHold = false, pressed = false;
      const cancelHold = () => { clearTimeout(holdTimer); holdTimer = null; tile.classList.remove("is-holding"); };
      const onPressStart = (e) => {
        if (e.type === "mousedown" && e.button !== 0) return;
        pressed = true; openedByHold = false;
        tile.classList.add("is-holding");
        holdTimer = setTimeout(() => {
          openedByHold = true; pressed = false; tile.classList.remove("is-holding");
          openWordById(id);
        }, 1000);
      };
      const onPressEnd = () => {
        if (!pressed) return;
        pressed = false; cancelHold();
        if (openedByHold) return;
        const cur = getStatus(id);
        const next = cur === "new" ? "known" : cur === "known" ? "learning" : "new";
        state.selectedId = id;
        setStatus(id, next);
        if (next === "known") {
          starFlashing = true;
          clearTimeout(starTimer);
          starTimer = setTimeout(() => { starFlashing = false; refreshStarOnly(); }, 1100);
        } else if (next === "learning") {
          const dirs = [-42, -26, -14, 16, 30, 46];
          pumpkinWindX = dirs[Math.floor(Math.random() * dirs.length)];
          pumpkinSmoking = true;
          clearTimeout(smokeTimer); clearTimeout(pantTimer);
          smokeTimer = setTimeout(() => {
            pumpkinSmoking = false; pumpkinPose = "pant"; refreshPumpkinOnly();
            pantTimer = setTimeout(() => { pumpkinPose = "sway"; refreshPumpkinOnly(); }, 3200);
          }, 3200);
        }
        render();
      };
      tile.addEventListener("mousedown", onPressStart);
      tile.addEventListener("mouseup", onPressEnd);
      tile.addEventListener("mouseleave", () => { pressed = false; cancelHold(); });
      tile.addEventListener("touchstart", onPressStart, { passive: true });
      tile.addEventListener("touchend", (e) => { e.preventDefault(); onPressEnd(); });
      tile.addEventListener("touchcancel", () => { pressed = false; cancelHold(); });
    });

    host.querySelectorAll("[data-open]").forEach((btn) => {
      btn.onclick = (e) => { e.stopPropagation(); openWordById(btn.dataset.open); };
    });
  }

  async function openWordById(id) {
    const idxEntry = indexWords.find((x) => x.id === id);
    if (!idxEntry) return;
    state.range = idxEntry.range;
    state.selectedId = idxEntry.id;
    save();
    try {
      const chunk = await loadRangeChunk(idxEntry.range);
      const raw = chunk.find((r) => r[1].toLowerCase() === id);
      if (!raw) { toast("Карточка слова не найдена"); return; }
      openWord = {
        rank: raw[0], w: raw[1], id: raw[1].toLowerCase(), ipa: raw[2], pos: raw[3],
        def: raw[4], ru: raw[5], ex: raw[6] || [], col: raw[7] || [],
        img: raw[8] || "", range: idxEntry.range
      };
      activeSlide = 0;
      render();
    } catch (e) {
      toast("Не удалось загрузить диапазон словаря");
    }
  }

  // ---------- Экран 2: Карточка изучения слова (пока без фото, масштаб +30%, свайп примеров, мини-карта внизу) ----------
  function renderCard(host, w) {
    const list = wordsInRange(w.range);
    const idx = list.findIndex((x) => x.id === w.id);
    const st = getStatus(w.id);
    const note = state.notes[w.id] || "";
    const totalSlides = w.ex.length + 1;
    if (activeSlide >= totalSlides) activeSlide = 0;
    const rStart = w.range * META.rangeSize + 1;
    const rEnd = (w.range + 1) * META.rangeSize;

    const slidesHtml = w.ex.map((pair, i) => `
      <div class="vc-slide" data-slide="${i}">
        <div class="vc-slide-top">
          <span class="vc-slide-badge">Пример ${i + 1} из ${w.ex.length}</span>
          <button type="button" class="vc-play-ex" data-say="${esc(pair[0])}" title="Озвучить пример (US)">▶</button>
        </div>
        <p class="vc-ex-en">${highlightWord(pair[0], w.w)}</p>
        <div class="vc-ex-ru-wrap">
          <button type="button" class="vc-ru-blur-box" title="Нажми, чтобы показать перевод">
            <span class="vc-ru-tag">RU</span>
            <span class="vc-blur-text">${esc(pair[1])}</span>
          </button>
        </div>
      </div>`).join("") + `
      <div class="vc-slide vc-slide-col" data-slide="${w.ex.length}">
        <div class="vc-slide-top">
          <span class="vc-slide-badge col">Словосочетания и слова-соседи</span>
        </div>
        <div class="vc-col-list">
          ${w.col.map((c) => `
            <div class="vc-col-item">
              <button type="button" class="vc-col-speak-zone" data-say="${esc(c[0])}" title="Озвучить (US)">
                <span class="vc-col-play-ico">🔊</span>
                <span class="vc-col-en">${esc(c[0])}</span>
              </button>
              <button type="button" class="vc-col-ru vc-blur-text" title="Нажми для перевода">${esc(c[1])}</button>
            </div>`).join("")}
        </div>
      </div>`;

    host.innerHTML = `
      <div class="vc-shell">
        <div class="vc-topbar">
          <button type="button" class="vc-circle-btn" id="vcBackBtn" title="Назад к списку слов">✕</button>
          <div class="vc-status-group">
            <button type="button" class="vc-st-btn known ${st === "known" ? "active" : ""}" data-st="known">Выучил</button>
            <button type="button" class="vc-st-btn learning ${st === "learning" ? "active" : ""}" data-st="learning">Не выучил</button>
          </div>
          <div class="vc-word-nav">
            <button type="button" class="vc-circle-btn" id="vcPrevWord" ${idx <= 0 ? "disabled" : ""} title="Предыдущее слово">‹</button>
            <button type="button" class="vc-circle-btn" id="vcNextWord" ${idx >= list.length - 1 ? "disabled" : ""} title="Следующее слово">›</button>
          </div>
        </div>

        <div class="vc-card">
          ${window.VocabVisuals ? window.VocabVisuals.renderHeroHtml(w) : ""}

          <div class="vc-body">
            <div class="vc-head-row">
              <h2 class="vc-word">${esc(w.w)}</h2>
              <button type="button" class="vc-speak-main" id="vcSpeakWord" title="Озвучить слово (US)">🔊 US</button>
            </div>

            <p class="vc-def">${esc(w.def)}</p>

            <div class="vc-meta-row">
              <span class="vc-pos">${esc(w.pos)}</span>
              <span class="vc-ipa">${esc(w.ipa)}</span>
              <button type="button" class="vc-tr-reveal" id="vcTrReveal" title="Нажми, чтобы открыть перевод">
                <span class="vc-blur-text">${esc(w.ru)}</span>
              </button>
            </div>

            <div class="vc-swipe-wrap" id="vcSwipeWrap">
              <div class="vc-swipe-track" id="vcSwipeTrack" style="transform:translateX(-${activeSlide * 100}%)">
                ${slidesHtml}
              </div>
            </div>
            <div class="vc-swipe-controls">
              <button type="button" class="vc-swipe-arrow" id="vcSlidePrev" title="Предыдущий пример">‹</button>
              <div class="vc-dots" id="vcDots">
                ${Array.from({ length: totalSlides }, (_, i) =>
                  `<button type="button" class="vc-dot ${i === activeSlide ? "active" : ""}" data-dot="${i}"></button>`
                ).join("")}
              </div>
              <button type="button" class="vc-swipe-arrow" id="vcSlideNext" title="Следующий пример / словосочетания">›</button>
            </div>
          </div>

          <div class="vc-note-bar">
            <span class="vc-note-ico">✎</span>
            <input type="text" id="vcNoteInput" class="vc-note-input" placeholder="Добавить личную заметку..." value="${esc(note)}" />
          </div>
        </div>

        <div class="vc-minimap-box">
          <div class="vc-minimap-label">Range ${rStart} – ${rEnd}</div>
          <div class="km-minimap">${buildMinimapHtml(w.range, w.id)}</div>
        </div>
      </div>`;

    const heroImg = host.querySelector(".vc-hero-img");
    if (heroImg) {
      heroImg.onerror = () => {
        const tpl = host.querySelector(".vc-svg-fallback-tpl");
        if (tpl && tpl.content) heroImg.replaceWith(tpl.content.cloneNode(true));
      };
    }

    $("vcBackBtn").onclick = () => { openWord = null; render(); };
    $("vcPrevWord").onclick = () => { if (idx > 0) openWordById(list[idx - 1].id); };
    $("vcNextWord").onclick = () => { if (idx < list.length - 1) openWordById(list[idx + 1].id); };
    $("vcSpeakWord").onclick = () => speakUS(w.w);

    host.querySelectorAll(".vc-st-btn").forEach((b) => {
      b.onclick = () => {
        const next = getStatus(w.id) === b.dataset.st ? "new" : b.dataset.st;
        setStatus(w.id, next);
        render();
      };
    });
    host.querySelectorAll(".vc-minimap-box [data-open]").forEach((b) => {
      b.onclick = () => openWordById(b.dataset.open);
    });

    $("vcTrReveal").onclick = (e) => e.currentTarget.classList.toggle("revealed");
    host.querySelectorAll(".vc-ru-blur-box, .vc-col-ru").forEach((b) => {
      b.onclick = (e) => { e.stopPropagation(); b.classList.toggle("revealed"); };
    });
    host.querySelectorAll("[data-say]").forEach((b) => {
      b.onclick = (e) => { e.stopPropagation(); speakUS(b.dataset.say); };
    });
    $("vcNoteInput").oninput = (e) => { state.notes[w.id] = e.target.value; save(); };

    const wrap = $("vcSwipeWrap"), track = $("vcSwipeTrack");
    const updateSlide = (next) => {
      activeSlide = Math.max(0, Math.min(totalSlides - 1, next));
      track.style.transition = "transform 0.28s cubic-bezier(.22,.61,.36,1)";
      track.style.transform = `translateX(-${activeSlide * 100}%)`;
      host.querySelectorAll(".vc-dot").forEach((d, i) => d.classList.toggle("active", i === activeSlide));
      $("vcSlidePrev").disabled = activeSlide === 0;
      $("vcSlideNext").disabled = activeSlide === totalSlides - 1;
    };
    $("vcSlidePrev").onclick = () => updateSlide(activeSlide - 1);
    $("vcSlideNext").onclick = () => updateSlide(activeSlide + 1);
    host.querySelectorAll(".vc-dot").forEach((d) => { d.onclick = () => updateSlide(+d.dataset.dot); });
    $("vcSlidePrev").disabled = activeSlide === 0;
    $("vcSlideNext").disabled = activeSlide === totalSlides - 1;

    let dragging = false, startX = 0, deltaX = 0;
    const onDown = (clientX, target) => {
      if (target.closest("button")) return;
      dragging = true; startX = clientX; deltaX = 0;
      track.style.transition = "none"; wrap.classList.add("dragging");
    };
    const onMove = (clientX) => {
      if (!dragging) return;
      deltaX = clientX - startX;
      track.style.transform = `translateX(calc(-${activeSlide * 100}% + ${(deltaX / Math.max(wrap.clientWidth, 1)) * 100}%))`;
    };
    const onUp = () => {
      if (!dragging) return;
      dragging = false; wrap.classList.remove("dragging");
      if (deltaX < -45 && activeSlide < totalSlides - 1) updateSlide(activeSlide + 1);
      else if (deltaX > 45 && activeSlide > 0) updateSlide(activeSlide - 1);
      else updateSlide(activeSlide);
    };

    wrap.addEventListener("mousedown", (e) => onDown(e.clientX, e.target));
    window.addEventListener("mousemove", (e) => onMove(e.clientX));
    window.addEventListener("mouseup", onUp);
    wrap.addEventListener("touchstart", (e) => onDown(e.touches[0].clientX, e.target), { passive: true });
    wrap.addEventListener("touchmove", (e) => onMove(e.touches[0].clientX), { passive: true });
    wrap.addEventListener("touchend", onUp);
  }

  render();
})();
