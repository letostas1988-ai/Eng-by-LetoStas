// Навигация, таймер, режим учителя
(function () {
  const E = window.Engine, D = window.LESSON_DATA, S = E.state;
  const $ = (id) => document.getElementById(id);
  const N = D.stages.length;

  function updateProgress() {
    $("progressLabel").textContent = `Этап ${S.current + 1} из ${N}`;
    const doneCount = D.stages.filter((_, i) => E.stageComplete(i)).length;
    $("progressFill").style.width = Math.round((doneCount / N) * 100) + "%";
    $("starsCounter").textContent = `⭐ ${E.gotStars()} / ${E.totalStars()}`;
    $("stageNav").querySelectorAll(".nav-item").forEach((b, i) => b.classList.toggle("done", E.stageComplete(i)));
    const ids = E.itemIds(D.stages[S.current]);
    const left = ids.filter((id) => !S.done[id]).length;
    $("stageStatusHint").textContent = ids.length ? (left ? `Осталось заданий: ${left}` : "✔ Всё выполнено!") : "";
  }
  E.onProgress = updateProgress;

  function buildNav() {
    $("stageNav").innerHTML = D.stages.map((s, i) => `<button type="button" class="nav-item" data-i="${i}"><span class="nav-num">${s.num}</span>
      <span class="nav-text"><span class="nav-title">${s.title}</span><span class="nav-meta">${s.typeLabel}</span></span></button>`).join("");
    $("stageNav").onclick = (e) => { const b = e.target.closest(".nav-item"); if (b) { go(+b.dataset.i); $("sidebar").classList.remove("open"); } };
  }

  function render() {
    const st = D.stages[S.current];
    S.visited[st.id] = true; E.save();
    window.Stages.render($("stageContent"), st);
    $("stageNav").querySelectorAll(".nav-item").forEach((b, i) => b.classList.toggle("active", i === S.current));
    $("teacherHintText").innerHTML = st.teacherHint;
    $("teacherTiming").textContent = `⏱ Урок ~60 мин • Этап ~${st.durationMin} мин`;
    $("prevStageBtn").disabled = S.current === 0;
    $("nextStageBtn").style.visibility = S.current === N - 1 ? "hidden" : "visible";
    updateProgress();
    window.TimerMedal && window.TimerMedal.onStageRendered();
  }
  E.rerender = render;

  function go(i) {
    if (i < 0 || i >= N) return;
    S.current = i; E.save(); render(); window.scrollTo({ top: 0, behavior: "smooth" });
  }
  $("prevStageBtn").onclick = () => go(S.current - 1);
  $("nextStageBtn").onclick = () => go(S.current + 1);
  const ws = document.querySelector(".workspace");
  try { if (localStorage.getItem("ps_sidebar_hidden") === "1") ws.classList.add("collapsed"); } catch (e) {}
  $("menuToggle").onclick = () => {
    if (matchMedia("(max-width: 960px)").matches) { $("sidebar").classList.toggle("open"); return; }
    const c = ws.classList.toggle("collapsed");
    try { localStorage.setItem("ps_sidebar_hidden", c ? "1" : "0"); } catch (e) {}
  };
  $("resetAllBtn").onclick = () => {
    if (!confirm("Сбросить весь прогресс и начать урок заново?")) return;
    S.done = {}; S.visited = {}; S.current = 0; S.final = null; S.exTimes = {}; E.save();
    window.TimerMedal && window.TimerMedal.reset();
    render();
  };

  // Режим учителя
  $("teacherModeToggle").onchange = (e) => $("teacherPanel").classList.toggle("hidden", !e.target.checked);

  buildNav();
  S.current = Math.min(Math.max(S.current || 0, 0), N - 1);
  render();
})();
