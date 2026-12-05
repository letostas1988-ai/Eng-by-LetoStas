// Движок: состояние, вспомогательные функции и переиспользуемые компоненты упражнений
(function () {
  const D = window.LESSON_DATA;
  const KEY = D.key || "ps4_lesson_v1";
  const E = {};
  E.state = { done: {}, visited: {}, current: 0, name: "", final: null, exTimes: {} };
  try { Object.assign(E.state, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
  if (!E.state.exTimes || typeof E.state.exTimes !== "object") E.state.exTimes = {};
  E.save = () => { try { localStorage.setItem(KEY, JSON.stringify(E.state)); } catch (e) {} };

  E.esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  E.norm = (s) => String(s).toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, " ").trim();
  E.shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  let toastTimer;
  E.toast = (msg) => {
    const t = document.getElementById("toast");
    t.textContent = msg; t.classList.remove("hidden");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.add("hidden"), 2200);
  };

  E.speak = (text) => {
    if (!("speechSynthesis" in window)) { E.toast("Озвучка не поддерживается в этом браузере"); return; }
    speechSynthesis.cancel();
    const voices = speechSynthesis.getVoices().filter((v) => /^en([-_]|$)/i.test(v.lang));
    const score = (v) => (/en[-_]US/i.test(v.lang) ? 10 : 0) + (/natural|online/i.test(v.name) ? 4 : 0) + (/google|microsoft/i.test(v.name) ? 2 : 0);
    const voice = voices.sort((a, b) => score(b) - score(a))[0];
    if (!voice) { E.toast("В системе нет английского голоса."); return; }
    const u = new SpeechSynthesisUtterance(text); u.voice = voice; u.lang = "en-US"; u.rate = 0.88;
    speechSynthesis.speak(u);
  };
  if ("speechSynthesis" in window) speechSynthesis.getVoices();

  // ID заданий, которые дают звёзды
  E.itemIds = (st) => {
    const ids = [];
    const add = (arr) => (arr || []).forEach((i) => ids.push(i.id));
    if (st.markerSort) add(st.markerSort.items);
    ["ex3a", "ex3b", "ex3c", "ex5a", "ex5b", "ex7a", "ex7b"].forEach((k) => st[k] && add(st[k].items));
    if (st.errorHunt) add(st.errorHunt.items);
    if (st.story) { st.story.segments.forEach((s) => typeof s !== "string" && ids.push(s.id)); add(st.story.comprehension); }
    (st.blocks || []).forEach((b) => {
      if (b.kind === "story") { b.segments.forEach((s) => typeof s !== "string" && ids.push(s.id)); add(b.comprehension); }
      else if (b.kind !== "tabs") add(b.items);
    });
    return ids;
  };
  E.totalStars = () => D.stages.reduce((n, s) => n + E.itemIds(s).length, 0);
  E.gotStars = () => Object.keys(E.state.done).length;
  E.stageComplete = (i) => {
    const st = D.stages[i], ids = E.itemIds(st);
    if (st.type === "test") return !!E.state.final;
    if (!ids.length) return !!E.state.visited[st.id];
    return ids.every((id) => E.state.done[id]);
  };
  E.markDone = (id) => {
    if (!E.state.done[id]) {
      E.state.done[id] = true;
      E.save();
      E.onProgress && E.onProgress();
      E.onItemDone && E.onItemDone(id);
    }
  };

  // ---------- Компонент: сортировка по корзинам ----------
  E.bucketEx = (host, cfg) => {
    host.innerHTML = `<div class="word-pool"></div><div class="buckets-grid">${cfg.buckets.map((b) =>
      `<div class="bucket" data-b="${b.id}"><div class="bucket-title"><span>${E.esc(b.title)}</span></div>
       <div class="task-sub" style="margin-bottom:8px">${E.esc(b.hint)}</div><div class="bucket-items"></div></div>`).join("")}</div>`;
    const pool = host.querySelector(".word-pool");
    let sel = null;
    E.shuffle(cfg.items).forEach((it) => {
      const chip = document.createElement("button");
      chip.className = "sort-chip"; chip.textContent = it.text; chip.type = "button";
      if (E.state.done[it.id]) host.querySelector(`[data-b="${it.bucket}"] .bucket-items`).appendChild(chip), chip.classList.add("correct");
      else pool.appendChild(chip);
      chip.onclick = () => {
        if (E.state.done[it.id]) return;
        if (sel) sel.el.classList.remove("selected");
        sel = { it, el: chip }; chip.classList.add("selected");
      };
    });
    host.querySelectorAll(".bucket").forEach((bk) => bk.onclick = () => {
      if (!sel) { E.toast("Сначала нажми на слово"); return; }
      const { it, el } = sel;
      if (it.bucket === bk.dataset.b) {
        el.classList.remove("selected"); el.classList.add("correct");
        bk.querySelector(".bucket-items").appendChild(el); sel = null; E.markDone(it.id);
      } else {
        el.classList.add("wrong"); setTimeout(() => el.classList.remove("wrong"), 600);
        E.toast("Подумай ещё 🙂");
      }
    });
  };

  // ---------- Компонент: выбор варианта ----------
  // items: {id, prompt(html), options[], answer, rule}
  E.choiceEx = (host, items) => {
    host.innerHTML = `<div class="task-list"></div>`;
    const list = host.firstChild;
    items.forEach((it) => {
      const row = document.createElement("div"); row.className = "task-row";
      row.innerHTML = `<div class="task-prompt">${it.prompt}</div><div class="task-controls"><div class="choice-group">${
        it.options.map((o) => `<button type="button" class="choice-btn">${E.esc(o)}</button>`).join("")}</div></div><div class="feedback-note"></div>`;
      const note = row.querySelector(".feedback-note");
      const btns = [...row.querySelectorAll(".choice-btn")];
      const setOk = (b) => { row.classList.add("is-correct"); b.classList.add("correct"); note.className = "feedback-note ok"; note.textContent = "✔ " + it.rule; };
      if (E.state.done[it.id]) setOk(btns.find((b) => b.textContent === it.answer));
      btns.forEach((b) => b.onclick = () => {
        if (E.state.done[it.id]) return;
        if (b.textContent === it.answer) { setOk(b); E.markDone(it.id); }
        else { b.classList.add("wrong"); row.classList.add("is-wrong"); note.className = "feedback-note err"; note.textContent = "✘ Попробуй ещё раз. Подумай, кто делает действие."; }
      });
      list.appendChild(row);
    });
  };

  // ---------- Компонент: ввод текста (авто-проверка при переходе к следующему заданию) ----------
  // items: {id, prompt(html с {{input}}), answers[], rule, hint}
  E.inputEx = (host, items) => {
    host.innerHTML = `<div class="task-list"></div>`;
    const list = host.firstChild;
    const checkers = [];
    items.forEach((it, idx) => {
      const isLast = idx === items.length - 1;
      const row = document.createElement("div"); row.className = "task-row";
      row.innerHTML = `<div class="task-prompt">${it.prompt.replace("{{input}}", `<input class="inline-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false">`)}${it.hint ? `<span class="task-sub">Подсказка: ${E.esc(it.hint)}</span>` : ""}</div>
        <div class="task-controls"><button type="button" class="btn ${isLast ? "btn-primary" : "btn-secondary"} btn-sm">${isLast ? "Проверить" : "Проверить"}</button></div><div class="feedback-note"></div>`;
      const inp = row.querySelector("input"), btn = row.querySelector("button"), note = row.querySelector(".feedback-note");
      const ok = () => { row.classList.remove("is-wrong"); row.classList.add("is-correct"); inp.disabled = true; btn.disabled = true; note.className = "feedback-note ok"; note.textContent = "✔ " + it.rule; };
      if (E.state.done[it.id]) { inp.value = it.answers[0]; ok(); }
      const check = () => {
        if (E.state.done[it.id] || !inp.value.trim()) return;
        if (it.answers.some((a) => E.norm(a) === E.norm(inp.value))) { ok(); E.markDone(it.id); }
        else { row.classList.add("is-wrong"); note.className = "feedback-note err"; note.textContent = "✘ Не совсем. Проверь окончание и помощника."; }
      };
      checkers.push(check);
      // При ответе на следующее задание автоматически проверяем предыдущие заполненные строки
      inp.onfocus = () => { for (let j = 0; j < idx; j++) checkers[j](); };
      if (!isLast) inp.onblur = () => { if (inp.value.trim()) check(); };
      btn.onclick = () => { if (isLast) checkers.forEach((fn) => fn()); else check(); };
      inp.onkeydown = (e) => {
        if (e.key === "Enter") {
          if (isLast) checkers.forEach((fn) => fn());
          else { check(); const nextInp = list.querySelectorAll("input:not(:disabled)")[0]; if (nextInp) nextInp.focus(); }
        }
      };
      list.appendChild(row);
    });
  };

  // ---------- Компонент: конструктор предложений (авто-проверка предыдущего при переходе к следующему) ----------
  E.builderEx = (host, items) => {
    host.innerHTML = "";
    const checkers = [];
    items.forEach((it, idx) => {
      const isLast = idx === items.length - 1;
      const card = document.createElement("div"); card.className = "builder-card";
      card.innerHTML = `<div class="builder-ru">🇷🇺 ${E.esc(it.ru)}</div><div class="builder-answer-zone"></div><div class="builder-pool"></div>
        <div class="ex-actions" style="margin-top:10px"><button type="button" class="btn ${isLast ? "btn-primary" : "btn-secondary"} btn-sm chk">Проверить</button><button type="button" class="btn btn-secondary btn-sm rst">Сначала</button></div><div class="feedback-note"></div>`;
      const zone = card.querySelector(".builder-answer-zone"), pool = card.querySelector(".builder-pool"), note = card.querySelector(".feedback-note");
      const finish = () => { card.classList.remove("is-wrong"); card.classList.add("is-correct"); note.className = "feedback-note ok"; note.textContent = "✔ " + it.rule; };
      const check = () => {
        if (E.state.done[it.id] || !zone.children.length) return;
        const got = [...zone.children].map((t) => t.textContent).join(" ");
        if (E.norm(got) === E.norm(it.answer)) { finish(); E.markDone(it.id); }
        else { card.classList.add("is-wrong"); note.className = "feedback-note err"; note.textContent = "✘ Порядок слов не верный. Вспомни: вопросительное слово → do/does → кто → глагол."; }
      };
      checkers.push(check);
      const tiles = E.shuffle(it.words).map((w) => {
        const t = document.createElement("button"); t.type = "button"; t.className = "word-tile"; t.textContent = w;
        t.onclick = () => {
          if (E.state.done[it.id]) return;
          for (let j = 0; j < idx; j++) checkers[j]();
          if (t.parentNode === pool) { zone.appendChild(t); t.classList.add("placed"); }
          else { pool.appendChild(t); t.classList.remove("placed"); }
        };
        pool.appendChild(t); return t;
      });
      if (E.state.done[it.id]) { zone.textContent = it.answer; pool.innerHTML = ""; finish(); }
      card.querySelector(".rst").onclick = () => { if (E.state.done[it.id]) return; tiles.forEach((t) => { pool.appendChild(t); t.classList.remove("placed"); }); card.classList.remove("is-wrong"); note.textContent = ""; };
      card.querySelector(".chk").onclick = () => { if (isLast) checkers.forEach((fn) => fn()); else check(); };
      host.appendChild(card);
    });
  };

  window.Engine = E;
})();
