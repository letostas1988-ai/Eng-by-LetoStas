// Круглый полупрозрачный таймер без цифр + эффект печати с ударом и дрожанием под упражнением
(function () {
  const E = window.Engine;
  const $ = (id) => document.getElementById(id);

  let running = false;
  let startMs = 0;
  let accSec = 0;
  let tick = null;

  const currentSec = () => running ? accSec + (Date.now() - startMs) / 1000 : accSec;

  const fmt = (sec) => {
    const s = Math.max(1, Math.round(sec));
    return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  };

  // Звук удара печати + звон медали (Web Audio API)
  function playStampSound() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      // Глухой удар штампа
      const thud = ctx.createOscillator(), tg = ctx.createGain();
      thud.type = "sine";
      thud.frequency.setValueAtTime(140, ctx.currentTime);
      thud.frequency.exponentialRampToValueAtTime(42, ctx.currentTime + 0.14);
      tg.gain.setValueAtTime(0.32, ctx.currentTime);
      tg.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);
      thud.connect(tg); tg.connect(ctx.destination);
      thud.start(); thud.stop(ctx.currentTime + 0.18);
      // Мелодичный отзвук
      [587.33, 880, 1174.66].forEach((freq, i) => {
        const osc = ctx.createOscillator(), g = ctx.createGain();
        osc.type = "triangle"; osc.frequency.value = freq;
        const t = ctx.currentTime + 0.08 + i * 0.07;
        g.gain.setValueAtTime(0.001, t);
        g.gain.exponentialRampToValueAtTime(0.13, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(t); osc.stop(t + 0.32);
      });
    } catch (e) {}
  }

  function tierFor(sec, itemCount) {
    const perItem = sec / Math.max(1, itemCount || 1);
    if (perItem <= 10) return { cls: "gold", icon: "🥇", title: "Золотая печать" };
    if (perItem <= 22) return { cls: "silver", icon: "🥈", title: "Серебряная печать" };
    return { cls: "bronze", icon: "🥉", title: "Бронзовая печать" };
  }

  function medalHtml(sec, itemCount, fresh) {
    const t = tierFor(sec, itemCount);
    return `<div class="ex-medal-stamp ${t.cls} ${fresh ? "just-stamped" : ""}">
      ${fresh ? '<span class="stamp-shockwave"></span>' : ""}
      <span class="ex-medal-ico">${t.icon}</span>
      <span class="ex-medal-info">
        <span class="ex-medal-title">${t.title}</span>
        <span class="ex-medal-time">⏱ <b>${fmt(sec)}</b></span>
      </span>
      <span class="ex-medal-seal">✓</span>
    </div>`;
  }

  function updateUI() {
    const box = $("floatingTimer");
    if (!box) return;
    box.classList.toggle("is-running", running);
    box.title = running ? "Таймер идёт (нажми для сброса)" : "Засечь время упражнения";
  }

  function start() {
    if (running) return;
    running = true;
    startMs = Date.now();
    clearInterval(tick);
    tick = setInterval(updateUI, 500);
    updateUI();
  }

  function reset() {
    running = false;
    accSec = 0;
    startMs = 0;
    clearInterval(tick); tick = null;
    updateUI();
  }

  // Полёт, приземление, удар и дрожание при постановке печати под упражнением
  function flyAndStamp(secEl, slot, exId, sec, itemCount) {
    if (!slot) return;
    const box = $("floatingTimer");
    const t = tierFor(sec, itemCount);
    const savedSec = Math.max(1, Math.round(sec));

    E.state.exTimes[exId] = savedSec;
    E.save();

    const landImpact = () => {
      playStampSound();
      slot.innerHTML = medalHtml(savedSec, itemCount, true);
      if (secEl) {
        secEl.classList.remove("ex-stamp-shake");
        void secEl.offsetWidth;
        secEl.classList.add("ex-stamp-shake");
        setTimeout(() => secEl.classList.remove("ex-stamp-shake"), 520);
      }
      E.toast(`${t.icon} Печать поставлена: ${fmt(savedSec)}!`);
    };

    if (!box || box.classList.contains("hidden")) {
      landImpact();
      return;
    }

    const from = box.getBoundingClientRect();
    slot.scrollIntoView({ behavior: "smooth", block: "nearest" });
    const to = slot.getBoundingClientRect();

    box.classList.add("morphing");
    const flyer = document.createElement("div");
    flyer.className = `flying-medal ${t.cls}`;
    flyer.innerHTML = `<span>${t.icon}</span><b>${fmt(savedSec)}</b>`;
    flyer.style.left = from.left + from.width / 2 + "px";
    flyer.style.top = from.top + from.height / 2 + "px";
    document.body.appendChild(flyer);

    requestAnimationFrame(() => {
      const targetX = to.left + Math.min(130, Math.max(65, to.width / 2));
      const targetY = to.top + 26;
      flyer.style.transform = `translate(${targetX - (from.left + from.width / 2)}px, ${targetY - (from.top + from.height / 2)}px) scale(1.45) rotate(-14deg)`;
    });

    setTimeout(() => {
      flyer.remove();
      box.classList.remove("morphing");
      landImpact();
    }, 560);
  }

  // Автоматическая остановка таймера в момент последнего ответа внутри упражнения
  function onItemDone(itemId) {
    if (!running && accSec === 0) return;
    const sections = document.querySelectorAll(".exercise-section[data-ex-items]");
    for (const secEl of sections) {
      const ids = (secEl.dataset.exItems || "").split(",").filter(Boolean);
      if (!ids.includes(itemId)) continue;
      if (ids.every((id) => E.state.done[id])) {
        const finalSec = Math.max(1, currentSec());
        const exId = secEl.dataset.exId || ("ex_" + itemId);
        reset();
        flyAndStamp(secEl, secEl.querySelector(".ex-medal-slot"), exId, finalSec, ids.length);
      }
      break;
    }
  }

  function completeFinal(slot) {
    if (!running && accSec === 0) return;
    const finalSec = Math.max(1, currentSec());
    reset();
    flyAndStamp(slot && slot.closest(".stage-card"), slot, "final_test", finalSec, 10);
  }

  function onStageRendered() {
    document.querySelectorAll(".exercise-section[data-ex-id]").forEach((secEl) => {
      const exId = secEl.dataset.exId;
      const saved = E.state.exTimes && E.state.exTimes[exId];
      const slot = secEl.querySelector(".ex-medal-slot");
      if (saved && slot) {
        const count = (secEl.dataset.exItems || "").split(",").filter(Boolean).length;
        slot.innerHTML = medalHtml(saved, count, false);
      }
    });
    const finalSlot = $("finalMedalSlot");
    if (finalSlot && E.state.exTimes && E.state.exTimes.final_test) {
      finalSlot.innerHTML = medalHtml(E.state.exTimes.final_test, 10, false);
    }
  }

  function getTotalTimedSeconds() {
    const vals = Object.values(E.state.exTimes || {}).filter((n) => typeof n === "number" && n > 0);
    return vals.reduce((a, b) => a + b, 0);
  }

  const mainBtn = $("ftMainBtn");
  if (mainBtn) {
    mainBtn.onclick = () => {
      if (running) { reset(); E.toast("Таймер сброшен"); }
      else { start(); E.toast("⏱ Таймер запущен!"); }
    };
  }

  E.onItemDone = onItemDone;
  updateUI();

  window.TimerMedal = { start, reset, onStageRendered, completeFinal, getTotalTimedSeconds, fmt };
})();
