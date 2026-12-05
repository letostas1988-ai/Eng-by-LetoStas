// Пьедестал 3-х лучших участников, рамка рейтинга и анимация «Мой Прогресс» с фейерверками и фанфарами
(function () {
  const E = window.Engine;
  const esc = E.esc;

  // Базовые участники рейтинга (секунды общего времени)
  const SEED_PARTICIPANTS = [
    { name: "София К.", time: 145 },
    { name: "Артём В.", time: 182 },
    { name: "Алиса М.", time: 215 },
    { name: "Максим Р.", time: 258 },
    { name: "Милана Т.", time: 294 },
    { name: "Даниил С.", time: 332 },
    { name: "Полина Н.", time: 378 },
    { name: "Егор Л.", time: 420 },
    { name: "Дарья П.", time: 475 }
  ];

  // 3 разные красивые SVG-фигурки для скрытых победителей на пьедестале
  const FIGURINES = {
    1: `<svg class="pod-fig fig-gold" viewBox="0 0 80 80" width="68" height="68" aria-hidden="true">
      <defs><linearGradient id="fg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="50%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#b45309"/></linearGradient></defs>
      <path d="M24 24 L31 12 L40 20 L49 12 L56 24 Z" fill="#fde047" stroke="#b45309" stroke-width="2"/>
      <ellipse cx="40" cy="48" rx="22" ry="23" fill="url(#fg1)" stroke="#92400e" stroke-width="2"/>
      <circle cx="32" cy="43" r="6" fill="#fff"/><circle cx="48" cy="43" r="6" fill="#fff"/>
      <circle cx="33" cy="43" r="3" fill="#1e293b"/><circle cx="49" cy="43" r="3" fill="#1e293b"/>
      <polygon points="40,47 36,53 44,53" fill="#ea580c"/>
      <path d="M20 50 Q12 42 18 35" fill="none" stroke="#d97706" stroke-width="4" stroke-linecap="round"/>
      <path d="M60 50 Q68 42 62 35" fill="none" stroke="#d97706" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
    2: `<svg class="pod-fig fig-silver" viewBox="0 0 80 80" width="62" height="62" aria-hidden="true">
      <defs><linearGradient id="fg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f1f5f9"/><stop offset="55%" stop-color="#94a3b8"/><stop offset="100%" stop-color="#38bdf8"/></linearGradient></defs>
      <polygon points="22,30 16,12 34,22" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
      <polygon points="58,30 64,12 46,22" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
      <ellipse cx="40" cy="47" rx="21" ry="20" fill="url(#fg2)" stroke="#475569" stroke-width="2"/>
      <path d="M26 54 Q40 66 54 54 Q40 48 26 54 Z" fill="#f8fafc"/>
      <circle cx="33" cy="42" r="3.2" fill="#0f172a"/><circle cx="47" cy="42" r="3.2" fill="#0f172a"/>
      <polygon points="40,48 37,52 43,52" fill="#0284c7"/>
      <polygon points="40,14 42,19 47,19 43,22 44,27 40,24 36,27 37,22 33,19 38,19" fill="#38bdf8"/>
    </svg>`,
    3: `<svg class="pod-fig fig-bronze" viewBox="0 0 80 80" width="58" height="58" aria-hidden="true">
      <defs><linearGradient id="fg3" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fed7aa"/><stop offset="55%" stop-color="#d97706"/><stop offset="100%" stop-color="#9a3412"/></linearGradient></defs>
      <circle cx="24" cy="26" r="9" fill="#ea580c" stroke="#7c2d12" stroke-width="2"/>
      <circle cx="56" cy="26" r="9" fill="#ea580c" stroke="#7c2d12" stroke-width="2"/>
      <circle cx="24" cy="26" r="4.5" fill="#fde68a"/><circle cx="56" cy="26" r="4.5" fill="#fde68a"/>
      <circle cx="40" cy="46" r="22" fill="url(#fg3)" stroke="#7c2d12" stroke-width="2"/>
      <ellipse cx="40" cy="52" rx="10" ry="8" fill="#ffedd5"/>
      <circle cx="32" cy="42" r="3" fill="#1e293b"/><circle cx="48" cy="42" r="3" fill="#1e293b"/>
      <ellipse cx="40" cy="49" rx="4" ry="2.8" fill="#7c2d12"/>
    </svg>`
  };

  // Лавровый венок SVG (под каждый цвет победителя)
  const laurelSvg = (cls) => `<svg class="pod-laurel ${cls}" viewBox="0 0 120 44" aria-hidden="true">
    <path d="M18 36 C8 26 10 12 24 6 M18 36 C28 38 38 35 46 30" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M102 36 C112 26 110 12 96 6 M102 36 C92 38 82 35 74 30" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
    <ellipse cx="14" cy="24" rx="5" ry="2.5" transform="rotate(-35 14 24)" fill="currentColor"/>
    <ellipse cx="16" cy="14" rx="5" ry="2.5" transform="rotate(-15 16 14)" fill="currentColor"/>
    <ellipse cx="26" cy="34" rx="5" ry="2.5" transform="rotate(20 26 34)" fill="currentColor"/>
    <ellipse cx="106" cy="24" rx="5" ry="2.5" transform="rotate(35 106 24)" fill="currentColor"/>
    <ellipse cx="104" cy="14" rx="5" ry="2.5" transform="rotate(15 104 14)" fill="currentColor"/>
    <ellipse cx="94" cy="34" rx="5" ry="2.5" transform="rotate(-20 94 34)" fill="currentColor"/>
  </svg>`;

  const fmt = (sec) => {
    const s = Math.max(0, Math.round(sec));
    return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  };

  // Web Audio: звук тика при проходе списка + фанфары + аплодисменты
  function playTick(step, total) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const osc = ctx.createOscillator(), g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = 320 + (step / Math.max(1, total)) * 420;
      g.gain.setValueAtTime(0.08, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.09);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(); osc.stop(ctx.currentTime + 0.1);
    } catch (e) {}
  }

  function playFanfareAndApplause(isPodium) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      // Фанфары
      const melody = isPodium
        ? [[523.25, 0, 0.14], [659.25, 0.14, 0.14], [783.99, 0.28, 0.16], [1046.5, 0.46, 0.55], [783.99, 0.65, 0.16], [1046.5, 0.84, 0.7]]
        : [[440, 0, 0.14], [554.37, 0.14, 0.14], [659.25, 0.28, 0.18], [880, 0.48, 0.55]];
      melody.forEach(([freq, start, dur]) => {
        const osc = ctx.createOscillator(), g = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.value = freq;
        const t = ctx.currentTime + start;
        g.gain.setValueAtTime(0.001, t);
        g.gain.exponentialRampToValueAtTime(0.18, t + 0.03);
        g.gain.exponentialRampToValueAtTime(0.001, t + dur);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(t); osc.stop(t + dur + 0.02);
      });
      // Лёгкие овации (фильтрованный шум с пульсацией)
      const bufSize = ctx.sampleRate * 1.8;
      const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) {
        const env = Math.sin((i / bufSize) * Math.PI);
        data[i] = (Math.random() * 2 - 1) * env * 0.25;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass"; filter.frequency.value = 1400; filter.Q.value = 0.8;
      const ng = ctx.createGain(); ng.gain.value = 0.12;
      noise.connect(filter); filter.connect(ng); ng.connect(ctx.destination);
      noise.start(ctx.currentTime + 0.35);
    } catch (e) {}
  }

  // Canvas-фейерверки с разным стилем для 1-го (золото), 2-го (серебро/лёд), 3-го (бронза/коралл) и общего результата
  function launchFireworks(canvas, style) {
    const ctx = canvas.getContext("2d");
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    const palettes = {
      1: ["#fde047", "#f59e0b", "#fef08a", "#fbbf24", "#ffffff"], // Золотые звёздные вспышки
      2: ["#e2e8f0", "#38bdf8", "#7dd3fc", "#94a3b8", "#ffffff"], // Серебряно-ледяные кристаллы
      3: ["#fb923c", "#f43f5e", "#fdba74", "#d97706", "#fde68a"], // Бронзово-коралловые фонтаны
      all: ["#6366f1", "#10b981", "#f59e0b", "#ec4899", "#38bdf8"]
    };
    const colors = palettes[style] || palettes.all;
    const particles = [];

    const spawnBurst = (cx, cy, count) => {
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
        const spd = style === 3 ? (3 + Math.random() * 5) : (2.5 + Math.random() * 6.5);
        particles.push({
          x: cx, y: cy,
          vx: Math.cos(ang) * spd,
          vy: style === 3 ? (-Math.abs(Math.sin(ang) * spd) - 2.5) : Math.sin(ang) * spd,
          size: style === 2 ? (3 + Math.random() * 4) : (2.5 + Math.random() * 4.5),
          color: colors[Math.floor(Math.random() * colors.length)],
          life: 1,
          decay: 0.012 + Math.random() * 0.014,
          shape: style === 1 ? "star" : style === 2 ? "diamond" : "circle"
        });
      }
    };

    const w = canvas.width, h = canvas.height;
    spawnBurst(w * 0.28, h * 0.32, 46);
    spawnBurst(w * 0.72, h * 0.32, 46);
    setTimeout(() => spawnBurst(w * 0.5, h * 0.24, 56), 360);
    setTimeout(() => spawnBurst(w * 0.22, h * 0.55, 38), 750);
    setTimeout(() => spawnBurst(w * 0.78, h * 0.55, 38), 1050);

    let raf = null;
    const step = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy;
        p.vy += 0.09; p.vx *= 0.985;
        p.life -= p.decay;
        if (p.life <= 0) { particles.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.translate(p.x, p.y);
        if (p.shape === "diamond") {
          ctx.rotate(Math.PI / 4);
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        } else if (p.shape === "star") {
          ctx.beginPath();
          for (let k = 0; k < 5; k++) {
            const a1 = (k * 2 * Math.PI) / 5 - Math.PI / 2;
            const a2 = a1 + Math.PI / 5;
            ctx.lineTo(Math.cos(a1) * p.size * 1.3, Math.sin(a1) * p.size * 1.3);
            ctx.lineTo(Math.cos(a2) * p.size * 0.5, Math.sin(a2) * p.size * 0.5);
          }
          ctx.closePath(); ctx.fill();
        } else {
          ctx.beginPath(); ctx.arc(0, 0, p.size, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
      if (particles.length > 0) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }

  let currentHost = null;
  let revealed = false;

  function buildList() {
    const myName = (E.state.name || "").trim() || "Ты";
    const myTime = window.TimerMedal ? window.TimerMedal.getTotalTimedSeconds() : 0;
    const list = SEED_PARTICIPANTS.map((p) => ({ ...p, isMe: false }));
    // Если ученик засёк хотя бы 1 упражнение — используем его реальное время, иначе ставим учебный ориентир
    const effectiveTime = myTime > 0 ? myTime : 310;
    list.push({ name: myName, time: effectiveTime, isMe: true, hasRealTime: myTime > 0 });
    list.sort((a, b) => a.time - b.time);
    return list;
  }

  function render(host) {
    if (!host) return;
    currentHost = host;
    const list = buildList();
    const top3 = list.slice(0, 3);
    const myIdx = list.findIndex((p) => p.isMe);
    const myEntry = list[myIdx];

    const slotCard = (place, person) => {
      const cls = place === 1 ? "first" : place === 2 ? "second" : "third";
      const ribbonText = place === 1 ? "Золото • 1 место" : place === 2 ? "Серебро • 2 место" : "Бронза • 3 место";
      return `
        <div class="pod-col pod-${cls} ${revealed ? "is-revealed" : "is-hidden"}" data-place="${place}">
          <div class="pod-winner-badge">
            <div class="pod-ribbon ribbon-${place}">${ribbonText}</div>
            ${laurelSvg("laurel-" + place)}
            <div class="pod-fig-wrap">${FIGURINES[place]}</div>
            <div class="pod-name">${revealed ? esc(person.name) : "???"}</div>
            <div class="pod-time">${revealed ? fmt(person.time) : "--:--"}</div>
          </div>
          <div class="pod-step step-${place}">
            <span class="pod-rank-num">${place}</span>
          </div>
        </div>`;
    };

    host.innerHTML = `
      <section class="podium-section">
        <div class="podium-head">
          <h3>🏆 Пьедестал скорости</h3>
          <p class="podium-sub">3 лучших участника по общему времени выполнения упражнений${myEntry.hasRealTime ? ` • Твоё время: <b>${fmt(myEntry.time)}</b>` : " • Засекай время плавающим таймером на упражнениях"}</p>
        </div>

        <div class="podium-stage">
          ${slotCard(2, top3[1])}
          ${slotCard(1, top3[0])}
          ${slotCard(3, top3[2])}
        </div>

        <div class="podium-cta-wrap">
          <button type="button" id="myProgressBtn" class="btn-progress-glow">✨ Мой Прогресс</button>
        </div>

        <div class="lb-frame">
          <div class="lb-frame-head">
            <span>Участники оценки по времени</span>
            <span>Всего: ${list.length}</span>
          </div>
          <div class="lb-list" id="lbList">
            ${list.map((p, i) => `
              <div class="lb-row ${p.isMe ? "is-me" : ""} ${revealed ? "is-revealed" : "is-masked"}" data-idx="${i}">
                <span class="lb-rank">#${i + 1}</span>
                <span class="lb-name">${revealed ? esc(p.name) : "Участник •••"}</span>
                <span class="lb-time">${revealed ? fmt(p.time) : "--:--"}</span>
              </div>`).join("")}
          </div>
        </div>
      </section>`;

    const btn = host.querySelector("#myProgressBtn");
    btn.onclick = () => runProgressAnimation(host, list, myIdx);
  }

  function runProgressAnimation(host, list, myIdx) {
    const btn = host.querySelector("#myProgressBtn");
    if (btn.disabled) return;
    btn.disabled = true;
    btn.textContent = "⏳ Считаем рейтинг...";

    const rows = [...host.querySelectorAll(".lb-row")];
    const myEntry = list[myIdx];
    const myPlace = myIdx + 1;
    const isPodium = myPlace <= 3;

    // Сброс к скрытому виду перед проходом
    rows.forEach((r) => { r.classList.remove("scan-active", "scan-hit"); });

    let cur = rows.length - 1;
    const timer = setInterval(() => {
      rows.forEach((r) => r.classList.remove("scan-active"));
      const row = rows[cur];
      const item = list[cur];
      row.classList.add("scan-active");
      row.classList.remove("is-masked");
      row.classList.add("is-revealed");
      row.querySelector(".lb-name").textContent = item.name;
      row.querySelector(".lb-time").textContent = fmt(item.time);
      row.scrollIntoView({ behavior: "smooth", block: "nearest" });
      playTick(rows.length - cur, rows.length);

      if (cur === myIdx) {
        clearInterval(timer);
        row.classList.add("scan-hit");
        setTimeout(() => showSpotlight(host, list, myEntry, myPlace, isPodium, btn), 420);
        return;
      }
      cur--;
      if (cur < 0) clearInterval(timer);
    }, 240);
  }

  function showSpotlight(host, list, myEntry, myPlace, isPodium, btn) {
    playFanfareAndApplause(isPodium);

    const overlay = document.createElement("div");
    overlay.className = `celebration-overlay ${isPodium ? "podium-win win-" + myPlace : "row-win"}`;

    const canvas = document.createElement("canvas");
    canvas.className = "fw-canvas";
    overlay.appendChild(canvas);

    const modal = document.createElement("div");
    modal.className = "celebration-card";

    if (isPodium) {
      const titles = { 1: "🥇 1 МЕСТО — ЧЕМПИОН!", 2: "🥈 2 МЕСТО — СЕРЕБРО!", 3: "🥉 3 МЕСТО — БРОНЗА!" };
      const ribbons = { 1: "Золотая лента победителя", 2: "Серебряная лента призёра", 3: "Бронзовая лента призёра" };
      modal.innerHTML = `
        <div class="cel-sunburst burst-${myPlace}"></div>
        <div class="pod-ribbon ribbon-${myPlace} big">${ribbons[myPlace]}</div>
        <div class="cel-laurel-wrap">${laurelSvg("laurel-" + myPlace)}</div>
        <div class="cel-fig-pop">${FIGURINES[myPlace]}</div>
        <h2 class="cel-title">${titles[myPlace]}</h2>
        <div class="cel-name">${esc(myEntry.name)}</div>
        <div class="cel-time">⏱ ${fmt(myEntry.time)}</div>
        <div class="cel-podium-base step-${myPlace}"><span>${myPlace}</span></div>
        <p class="cel-ovation">👏 Браво! Фантастическая скорость и точность!</p>
        <button type="button" class="btn btn-primary btn-sm cel-close-btn">Вернуться к пьедесталу</button>`;
    } else {
      modal.innerHTML = `
        <div class="cel-badge">🎉 ТВОЙ РЕЗУЛЬТАТ</div>
        <div class="cel-row-spotlight">
          <span class="cel-place">#${myPlace} место</span>
          <span class="cel-row-name">${esc(myEntry.name)}</span>
          <span class="cel-row-time">⏱ ${fmt(myEntry.time)}</span>
        </div>
        <p class="cel-ovation">👏 Отличная работа! Попробуй побить свой рекорд в следующем раунде!</p>
        <button type="button" class="btn btn-primary btn-sm cel-close-btn">Показать всех участников</button>`;
    }

    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    const stopFw = launchFireworks(canvas, isPodium ? myPlace : "all");

    const close = () => {
      if (overlay.classList.contains("closing")) return;
      overlay.classList.add("closing");
      setTimeout(() => {
        stopFw();
        overlay.remove();
        revealAll(host, list, myIdxFromList(list));
        btn.disabled = false;
        btn.textContent = "✨ Повторить анимацию прогресса";
      }, 480);
    };

    modal.querySelector(".cel-close-btn").onclick = close;
    setTimeout(close, isPodium ? 4200 : 3400);
  }

  function myIdxFromList(list) { return list.findIndex((p) => p.isMe); }

  function revealAll(host, list, myIdx) {
    revealed = true;
    const top3 = list.slice(0, 3);
    [1, 2, 3].forEach((place) => {
      const col = host.querySelector(`.pod-col[data-place="${place}"]`);
      if (!col || !top3[place - 1]) return;
      col.classList.remove("is-hidden");
      col.classList.add("is-revealed", "pop-reveal");
      col.querySelector(".pod-name").textContent = top3[place - 1].name;
      col.querySelector(".pod-time").textContent = fmt(top3[place - 1].time);
    });
    host.querySelectorAll(".lb-row").forEach((r, i) => {
      r.classList.remove("is-masked", "scan-active");
      r.classList.add("is-revealed");
      if (i === myIdx) r.classList.add("scan-hit");
      r.querySelector(".lb-name").textContent = list[i].name;
      r.querySelector(".lb-time").textContent = fmt(list[i].time);
    });
  }

  function syncName() {
    if (currentHost) render(currentHost);
  }

  window.Podium = { render, syncName };
})();
