// Отрисовка этапов урока
(function () {
  const E = window.Engine, D = window.LESSON_DATA, esc = E.esc;
  const R = {};

  const header = (st) => `<div class="stage-header"><div><span class="stage-tag ${st.type === "complex" ? "practice" : st.type}">${esc(st.typeLabel)}</span>
    <h2>${esc(st.title)}</h2><p class="stage-subtitle">${esc(st.subtitle)}</p></div></div>`;
  const exHead = (t, d) => `<div class="ex-head"><h3 class="ex-title">${esc(t)}</h3></div><p class="ex-desc">${esc(d)}</p>`;
  const section = (t, d, exId, ids) => {
    const s = document.createElement("section"); s.className = "exercise-section";
    if (exId) s.dataset.exId = exId;
    if (ids && ids.length) s.dataset.exItems = ids.join(",");
    s.innerHTML = exHead(t, d) + `<div class="ex-body"></div><div class="ex-medal-slot"></div>`;
    return s;
  };
  const addEx = (card, t, d, fn, exId, ids) => { const s = section(t, d, exId, ids); card.appendChild(s); fn(s.querySelector(".ex-body")); };

  // ----- 1. Введение -----
  R.intro = (card, st) => {
    card.insertAdjacentHTML("beforeend", `
      <div class="callout"><b>Present Simple</b> (настоящее простое время) рассказывает о том, что мы делаем <b>регулярно</b>: привычки, режим дня, расписание, а также о фактах.<br>
      <i>I wake up at 7. Cats like milk.</i> Отвечает на вопрос: <b>что делаешь обычно?</b></div>
      <h3>Слова из твоего дня (нажми на карточку — услышишь слово)</h3>
      <div class="vocab-grid">${D.vocab.map((v, i) => `<div class="vocab-card" data-i="${i}"><div class="vocab-top"><span class="vocab-emoji">${v.emoji}</span><span class="speak-btn">🔊</span></div>
        <div class="vocab-en">${esc(v.en)}</div><div class="vocab-ru">${esc(v.ru)}</div><div class="vocab-ru"><i>${esc(v.example)}</i></div></div>`).join("")}</div>`);
    card.querySelectorAll(".vocab-card").forEach((c) => c.onclick = () => E.speak(D.vocab[c.dataset.i].example));
    addEx(card, st.markerSort.title, st.markerSort.desc, (h) => E.bucketEx(h, st.markerSort), st.id + "_marker", st.markerSort.items.map((i) => i.id));
  };

  // ----- 2. Теория: утверждения -----
  R["theory-aff"] = (card, st) => {
    card.insertAdjacentHTML("beforeend", `
      <div class="theory-grid">
        <div class="rule-box blue"><h3>👥 Команда 1</h3><p><span class="pill pill-blue">I</span> <span class="pill pill-blue">you</span> <span class="pill pill-blue">we</span> <span class="pill pill-blue">they</span></p>
          <p>Глагол <b>без изменений</b>:<br><i>I play. We play. They play.</i></p></div>
        <div class="rule-box amber"><h3>🧍 Команда 2</h3><p><span class="pill pill-amber">he</span> <span class="pill pill-amber">she</span> <span class="pill pill-amber">it</span></p>
          <p>К глаголу добавляем <b>хвостик -s / -es</b>:<br><i>He plays. She watches. It runs.</i></p></div>
      </div>
      <div class="callout warning">Один человек, животное или предмет (<i>Tom, my mum, the dog</i>) — это he / she / it. Несколько (<i>Tom and Ben, cats</i>) — это they.</div>
      <table class="grammar-table"><tr><th>Правило</th><th>Пример</th></tr>
        <tr><td>Обычно + <b>s</b></td><td>play → plays, read → reads</td></tr>
        <tr><td>После <b>-ch, -sh, -x, -o</b> + <b>es</b></td><td>watch → watch<b>es</b>, wash → wash<b>es</b>, go → go<b>es</b></td></tr>
        <tr><td>Согласная + <b>y</b> → <b>ies</b></td><td>study → stud<b>ies</b>, fly → fl<b>ies</b> (но play → plays)</td></tr>
        <tr><td>Исключение</td><td>have → <b>has</b></td></tr></table>
      <h3>🔬 Лаборатория окончаний</h3>
      <div class="lab-box"><div class="lab-controls" id="labSubj"></div><div class="lab-controls" id="labVerb"></div>
        <div class="lab-result"><div><div class="lab-sentence" id="labSentence"></div><div class="task-sub" id="labRule"></div></div><button class="speak-btn" id="labSpeak" type="button">🔊 Послушать</button></div></div>`);
    const L = st.lab; let si = 0, vi = 0;
    const subj = card.querySelector("#labSubj"), verb = card.querySelector("#labVerb");
    subj.innerHTML = L.subjects.map((s, i) => `<button type="button" class="toggle-chip ${s.type === "s" ? "amber" : ""}" data-i="${i}">${esc(s.label)}</button>`).join("");
    verb.innerHTML = L.verbs.map((v, i) => `<button type="button" class="toggle-chip" data-i="${i}">${esc(v.base)}</button>`).join("");
    const upd = () => {
      const s = L.subjects[si], v = L.verbs[vi], f = s.type === "s" ? v.sForm : v.base;
      subj.querySelectorAll(".toggle-chip").forEach((b, i) => b.classList.toggle("active", i === si));
      verb.querySelectorAll(".toggle-chip").forEach((b, i) => b.classList.toggle("active", i === vi));
      const sp = s.speak + " " + f + " " + v.tail + ".";
      card.querySelector("#labSentence").innerHTML = `${esc(s.speak)} <span class="${s.type === "s" ? "hl-amber" : "hl-blue"}">${esc(f)}</span> ${esc(v.tail)}.`;
      card.querySelector("#labRule").textContent = s.type === "s" ? `${v.rule} Читается ${v.sound}` : "Команда 1: глагол не меняется.";
      card.querySelector("#labSpeak").onclick = () => E.speak(sp);
    };
    subj.onclick = (e) => { const b = e.target.closest("button"); if (b) { si = +b.dataset.i; upd(); } };
    verb.onclick = (e) => { const b = e.target.closest("button"); if (b) { vi = +b.dataset.i; upd(); } };
    upd();
  };

  // ----- 3. Практика: утверждения -----
  R["practice-aff"] = (card, st) => {
    addEx(card, st.ex3a.title, st.ex3a.desc, (h) => E.bucketEx(h, st.ex3a), "ex3a", st.ex3a.items.map((i) => i.id));
    addEx(card, st.ex3b.title, st.ex3b.desc, (h) => E.inputEx(h, st.ex3b.items.map((i) => ({
      id: i.id, prompt: `He/She/It: <b>${esc(i.base)}</b> → {{input}}`, answers: [i.answer], rule: i.hint, hint: ""
    }))), "ex3b", st.ex3b.items.map((i) => i.id));
    addEx(card, st.ex3c.title, st.ex3c.desc, (h) => E.choiceEx(h, st.ex3c.items.map((i) => ({
      id: i.id, prompt: `${esc(i.before)} <b>___</b> ${esc(i.after)}`, options: i.options, answer: i.answer, rule: i.rule }))), "ex3c", st.ex3c.items.map((i) => i.id));
  };

  // ----- 4. Теория: отрицания -----
  R["theory-neg"] = (card, st) => {
    card.insertAdjacentHTML("beforeend", `
      <div class="theory-grid">
        <div class="rule-box blue"><h3>I / you / we / they</h3><p>I <span class="hl-rose">don't</span> play.<br>(do + not = <b>don't</b>)</p></div>
        <div class="rule-box amber"><h3>he / she / it</h3><p>He <span class="hl-rose">doesn't</span> play.<br>(does + not = <b>doesn't</b>)</p></div>
      </div>
      <div class="callout danger"><b>Золотое правило:</b> после <b>don't / doesn't</b> глагол всегда в начальной форме — <b>без -s</b>. Помощник <i>does</i> забрал хвостик себе!<br>
      ❌ He doesn't plays. ✅ He doesn't play.</div>
      <div class="callout warning"><b>never</b> — «никогда» уже содержит отрицание: <i>I never eat fish</i> (а не «I don't never»).</div>
      <h3>🧲 Превращаем утверждение в отрицание (нажми кнопку)</h3><div id="negDemos"></div>`);
    const host = card.querySelector("#negDemos");
    st.magnetExamples.forEach((m) => {
      const d = document.createElement("div"); d.className = "lab-box";
      d.innerHTML = `<div class="lab-result"><div><div class="lab-sentence">${esc(m.aff)}</div><div class="lab-sentence hl-rose neg" style="display:none">${esc(m.neg)}</div>
        <div class="task-sub note" style="display:none"><b>${esc(m.who)}.</b> ${esc(m.note)}</div></div><button type="button" class="btn btn-secondary btn-sm">Сделать отрицание ➜</button></div>`;
      const b = d.querySelector("button");
      b.onclick = () => { const n = d.querySelector(".neg"), t = d.querySelector(".note"); const show = n.style.display === "none";
        n.style.display = t.style.display = show ? "block" : "none"; b.textContent = show ? "Вернуть назад" : "Сделать отрицание ➜"; if (show) E.speak(m.neg); };
      host.appendChild(d);
    });
  };

  // ----- 5. Практика: отрицания -----
  R["practice-neg"] = (card, st) => {
    addEx(card, st.ex5a.title, st.ex5a.desc, (h) => E.choiceEx(h, st.ex5a.items.map((i) => ({
      id: i.id, prompt: `${esc(i.before)} <b>___</b> ${esc(i.after)}`, options: i.options, answer: i.answer, rule: i.rule }))), "ex5a", st.ex5a.items.map((i) => i.id));
    addEx(card, st.ex5b.title, st.ex5b.desc, (h) => E.inputEx(h, st.ex5b.items.map((i) => ({
      id: i.id, prompt: `<i>${esc(i.source)}</i><br>${esc(i.before)} {{input}} ${esc(i.after)}`, answers: i.answers, rule: i.rule }))), "ex5b", st.ex5b.items.map((i) => i.id));
  };

  // ----- 6. Теория: вопросы -----
  R["theory-q"] = (card, st) => {
    card.insertAdjacentHTML("beforeend", `
      <div class="theory-grid">
        <div class="rule-box blue"><h3>Do + I/you/we/they</h3><p><span class="hl-blue">Do</span> you like pizza?<br>Yes, I <b>do</b>. / No, I <b>don't</b>.</p></div>
        <div class="rule-box amber"><h3>Does + he/she/it</h3><p><span class="hl-amber">Does</span> he play football?<br>Yes, he <b>does</b>. / No, he <b>doesn't</b>.</p></div>
      </div>
      <div class="callout"><b>Порядок слов:</b> (вопросительное слово) → <b>Do/Does</b> → кто → глагол <u>без -s</u> → остальное.<br><i>Where does she live?</i></div>
      <h3>❓ Разберём вопросы (нажми кнопку)</h3><div id="qDemos"></div>`);
    const host = card.querySelector("#qDemos");
    st.questionDemos.forEach((m) => {
      const d = document.createElement("div"); d.className = "lab-box";
      d.innerHTML = `<div class="lab-result"><div><div class="lab-sentence">${esc(m.aff)}</div><div class="lab-sentence hl-green q" style="display:none">${esc(m.question)}</div>
        <div class="task-sub note" style="display:none">✅ ${esc(m.yes)} &nbsp; ❌ ${esc(m.no)}<br>${esc(m.note)}</div></div><button type="button" class="btn btn-secondary btn-sm">Сделать вопрос ➜</button></div>`;
      const b = d.querySelector("button");
      b.onclick = () => { const q = d.querySelector(".q"), t = d.querySelector(".note"); const show = q.style.display === "none";
        q.style.display = t.style.display = show ? "block" : "none"; b.textContent = show ? "Вернуть назад" : "Сделать вопрос ➜"; if (show) E.speak(m.question); };
      host.appendChild(d);
    });
  };

  // ----- 7. Практика: вопросы -----
  R["practice-q"] = (card, st) => {
    addEx(card, st.ex7a.title, st.ex7a.desc, (h) => E.builderEx(h, st.ex7a.items), "ex7a", st.ex7a.items.map((i) => i.id));
    addEx(card, st.ex7b.title, st.ex7b.desc, (h) => E.choiceEx(h, st.ex7b.items.map((i) => ({
      id: i.id, prompt: `<b>${esc(i.question)}</b>`, options: i.options, answer: i.answer, rule: i.rule }))), "ex7b", st.ex7b.items.map((i) => i.id));
  };

  // ----- 8. Детектив + рассказ -----
  R["reading-errors"] = (card, st) => {
    addEx(card, st.errorHunt.title, st.errorHunt.desc, (h) => {
      st.errorHunt.items.forEach((it) => {
        const row = document.createElement("div"); row.className = "task-row";
        row.innerHTML = `<div class="task-prompt"><div class="error-sentence"></div></div><div class="task-controls fix" style="display:none"><span class="task-sub">Правильно:</span><div class="choice-group"></div></div><div class="feedback-note"></div>`;
        const sent = row.querySelector(".error-sentence"), fix = row.querySelector(".fix"), grp = fix.querySelector(".choice-group"), note = row.querySelector(".feedback-note");
        const tokBtns = it.tokens.map((t, i) => { const b = document.createElement("button"); b.type = "button"; b.className = "token-btn"; b.textContent = t; sent.appendChild(b); return b; });
        const solved = () => { row.classList.remove("is-wrong"); row.classList.add("is-correct"); tokBtns[it.errIndex].textContent = it.fixAnswer; tokBtns[it.errIndex].className = "token-btn fixed-ok"; fix.style.display = "none"; note.className = "feedback-note ok"; note.textContent = "✔ " + it.rule; };
        grp.innerHTML = it.fixOptions.map((o) => `<button type="button" class="choice-btn">${esc(o)}</button>`).join("");
        if (E.state.done[it.id]) { solved(); return h.appendChild(row); }
        tokBtns.forEach((b, i) => b.onclick = () => {
          if (E.state.done[it.id]) return;
          if (i === it.errIndex) { b.classList.add("selected-err"); fix.style.display = "flex"; note.textContent = ""; }
          else { E.toast("В этом слове ошибки нет 🙂"); }
        });
        grp.querySelectorAll(".choice-btn").forEach((c) => c.onclick = () => {
          if (c.textContent === it.fixAnswer) { solved(); E.markDone(it.id); }
          else { c.classList.add("wrong"); note.className = "feedback-note err"; note.textContent = "✘ Это не подходит. Вспомни правило."; }
        });
        h.appendChild(row);
      });
    }, "errorHunt", st.errorHunt.items.map((i) => i.id));
    const storyIds = [
      ...st.story.segments.filter((s) => typeof s !== "string").map((s) => s.id),
      ...st.story.comprehension.map((i) => i.id)
    ];
    addEx(card, st.story.title, st.story.desc, (h) => {
      const box = document.createElement("div"); box.className = "story-box";
      st.story.segments.forEach((s) => {
        if (typeof s === "string") { box.appendChild(document.createTextNode(s)); return; }
        const sel = document.createElement("select"); sel.className = "story-select";
        sel.innerHTML = `<option value="">…</option>` + s.options.map((o) => `<option>${esc(o)}</option>`).join("");
        const mark = () => { sel.className = "story-select ok"; sel.value = s.answer; sel.disabled = true; };
        if (E.state.done[s.id]) mark();
        sel.onchange = () => { if (!sel.value) return; if (sel.value === s.answer) { mark(); E.markDone(s.id); } else { sel.className = "story-select err"; E.toast("Подсказка: " + s.rule.split("→")[0]); } };
        box.appendChild(sel);
      });
      h.appendChild(box);
      const act = document.createElement("div"); act.className = "ex-actions";
      act.innerHTML = `<button type="button" class="speak-btn">🔊 Прослушать текст</button>`;
      act.firstChild.onclick = () => E.speak(st.story.fullTextForSpeech);
      h.appendChild(act);
      const q = document.createElement("div"); q.style.marginTop = "14px"; h.appendChild(q);
      E.choiceEx(q, st.story.comprehension.map((i) => ({ id: i.id, prompt: `<b>${esc(i.q)}</b>`, options: i.options, answer: i.answer, rule: i.rule })));
    }, "story", storyIds);
  };

  // ----- 9. Итоговый тест -----
  R["final-test"] = (card, st) => {
    const sec = document.createElement("div"); card.appendChild(sec);
    const picks = {};
    const prev = E.state.final;
    sec.innerHTML = st.questions.map((q) => `<div class="quiz-card" data-id="${q.id}"><div class="quiz-q">${esc(q.q)}</div><div class="choice-group">${
      q.options.map((o) => `<button type="button" class="choice-btn">${esc(o)}</button>`).join("")}</div><div class="feedback-note"></div></div>`).join("") +
      `<div class="ex-actions"><button type="button" class="btn btn-success" id="finalCheck">Завершить тест</button><button type="button" class="btn btn-secondary" id="finalRetry">Пройти заново</button></div><div class="ex-medal-slot" id="finalMedalSlot"></div><div id="finalResult"></div><div id="podiumHost"></div>`;
    sec.querySelectorAll(".quiz-card").forEach((c) => {
      const id = c.dataset.id;
      c.querySelectorAll(".choice-btn").forEach((b) => b.onclick = () => {
        if (E.state.final) return;
        c.querySelectorAll(".choice-btn").forEach((x) => x.classList.remove("picked")); b.classList.add("picked"); picks[id] = b.textContent;
      });
    });
    const grade = (n) => { const p = n / st.questions.length; return p >= 0.9 ? 5 : p >= 0.7 ? 4 : p >= 0.5 ? 3 : 2; };
    const showResult = (score, answers) => {
      st.questions.forEach((q) => {
        const c = sec.querySelector(`[data-id="${q.id}"]`), ok = answers[q.id] === q.answer, note = c.querySelector(".feedback-note");
        c.classList.add(ok ? "is-correct" : "is-wrong");
        c.querySelectorAll(".choice-btn").forEach((b) => { b.classList.remove("picked"); if (b.textContent === q.answer) b.classList.add("correct"); else if (b.textContent === answers[q.id]) b.classList.add("wrong"); });
        note.className = "feedback-note " + (ok ? "ok" : "err"); note.textContent = (ok ? "✔ " : "✘ ") + q.rule;
      });
      const g = grade(score), name = E.state.name || "";
      sec.querySelector("#finalResult").innerHTML = `<div class="diploma-box"><h2>🏆 Диплом знатока Present Simple</h2>
        <p>Правильных ответов: <b>${score} из ${st.questions.length}</b> &nbsp;•&nbsp; Звёзд за урок: <b>⭐ ${E.gotStars()} / ${E.totalStars()}</b></p>
        <div class="grade-badge">${g}</div>
        <p><input id="nameInp" class="inline-input wide" placeholder="Имя ученика" value="${esc(name)}"></p>
        <p id="dipName" style="font-size:1.3rem;font-weight:700"></p>
        <p>${g >= 5 ? "Отлично! Ты настоящий мастер Present Simple!" : g === 4 ? "Хорошо! Осталось повторить пару правил." : "Хорошая попытка! Повтори теорию и попробуй ещё раз."}</p>
        <button class="btn btn-secondary btn-sm" onclick="window.print()" type="button">🖨 Распечатать</button></div>`;
      const inp = sec.querySelector("#nameInp"), dn = sec.querySelector("#dipName");
      const up = () => { dn.textContent = inp.value ? "Награждается: " + inp.value : ""; E.state.name = inp.value; E.save(); window.Podium && window.Podium.syncName(); };
      inp.oninput = up; up();
    };
    sec.querySelector("#finalCheck").onclick = () => {
      if (E.state.final) return;
      if (Object.keys(picks).length < st.questions.length) { E.toast("Ответь на все вопросы"); return; }
      const score = st.questions.filter((q) => picks[q.id] === q.answer).length;
      E.state.final = { score, answers: picks }; E.save(); showResult(score, picks); E.onProgress && E.onProgress();
      window.TimerMedal && window.TimerMedal.completeFinal(sec.querySelector("#finalMedalSlot"));
      window.Podium && window.Podium.render(sec.querySelector("#podiumHost"));
    };
    sec.querySelector("#finalRetry").onclick = () => { E.state.final = null; E.save(); E.onProgress && E.onProgress(); E.rerender(); };
    if (prev) showResult(prev.score, prev.answers);
    window.Podium && window.Podium.render(sec.querySelector("#podiumHost"));
  };

  R.render = (card, st) => {
    card.innerHTML = header(st);
    if (st.questions) return R["final-test"](card, st);
    if (R[st.id]) return R[st.id](card, st);
    if (R.generic) R.generic(card, st);
  };
  window.Stages = R;
})();
