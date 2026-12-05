// Универсальный рендер этапов, описанных блоками (stage.theoryHtml + stage.blocks)
(function () {
  const E = window.Engine, esc = E.esc, R = window.Stages;

  const addSection = (card, title, desc, exId, ids) => {
    const s = document.createElement("section"); s.className = "exercise-section";
    if (exId) s.dataset.exId = exId;
    if (ids && ids.length) s.dataset.exItems = ids.join(",");
    s.innerHTML = `<div class="ex-head"><h3 class="ex-title">${esc(title)}</h3></div>${desc ? `<p class="ex-desc">${esc(desc)}</p>` : ""}<div class="ex-body"></div><div class="ex-medal-slot"></div>`;
    card.appendChild(s); return s.querySelector(".ex-body");
  };

  // Карточки с вкладками: нажал вкладку — увидел и услышал вариант
  function tabsBlock(host, items) {
    items.forEach((it) => {
      const d = document.createElement("div"); d.className = "lab-box";
      d.innerHTML = `${it.title ? `<div style="font-weight:700;margin-bottom:8px">${esc(it.title)}</div>` : ""}<div class="lab-controls"></div>
        <div class="lab-result"><div><div class="lab-sentence"></div><div class="task-sub"></div></div><button class="speak-btn" type="button">🔊</button></div>`;
      const bar = d.querySelector(".lab-controls"), sent = d.querySelector(".lab-sentence"), note = d.querySelector(".task-sub");
      let cur = 0;
      const show = (i, say) => {
        cur = i; const t = it.tabs[i];
        bar.querySelectorAll(".toggle-chip").forEach((b, j) => b.classList.toggle("active", j === i));
        sent.textContent = t.text; note.textContent = t.note || it.note || "";
        if (say) E.speak(t.text);
      };
      it.tabs.forEach((t, i) => { const b = document.createElement("button"); b.type = "button"; b.className = "toggle-chip"; b.textContent = t.label; b.onclick = () => show(i, true); bar.appendChild(b); });
      d.querySelector(".speak-btn").onclick = () => E.speak(it.tabs[cur].text);
      show(0, false); host.appendChild(d);
    });
  }

  // Найди ошибку
  function errorsBlock(h, items) {
    items.forEach((it) => {
      const row = document.createElement("div"); row.className = "task-row";
      row.innerHTML = `<div class="task-prompt"><div class="error-sentence"></div></div><div class="task-controls fix" style="display:none"><span class="task-sub">Правильно:</span><div class="choice-group"></div></div><div class="feedback-note"></div>`;
      const sent = row.querySelector(".error-sentence"), fix = row.querySelector(".fix"), grp = fix.querySelector(".choice-group"), note = row.querySelector(".feedback-note");
      const tb = it.tokens.map((t) => { const b = document.createElement("button"); b.type = "button"; b.className = "token-btn"; b.textContent = t; sent.appendChild(b); return b; });
      const solved = () => { row.classList.remove("is-wrong"); row.classList.add("is-correct"); tb[it.errIndex].textContent = it.fixAnswer; tb[it.errIndex].className = "token-btn fixed-ok"; fix.style.display = "none"; note.className = "feedback-note ok"; note.textContent = "✔ " + it.rule; };
      grp.innerHTML = it.fixOptions.map((o) => `<button type="button" class="choice-btn">${esc(o)}</button>`).join("");
      if (E.state.done[it.id]) { solved(); h.appendChild(row); return; }
      tb.forEach((b, i) => b.onclick = () => {
        if (E.state.done[it.id]) return;
        if (i === it.errIndex) { b.classList.add("selected-err"); fix.style.display = "flex"; note.textContent = ""; } else E.toast("В этом слове ошибки нет 🙂");
      });
      grp.querySelectorAll(".choice-btn").forEach((c) => c.onclick = () => {
        if (c.textContent === it.fixAnswer) { solved(); E.markDone(it.id); }
        else { c.classList.add("wrong"); note.className = "feedback-note err"; note.textContent = "✘ Это не подходит. Вспомни правило."; }
      });
      h.appendChild(row);
    });
  }

  // Текст с выбором форм + вопросы по тексту
  function storyBlock(h, b) {
    const box = document.createElement("div"); box.className = "story-box";
    b.segments.forEach((s) => {
      if (typeof s === "string") { box.appendChild(document.createTextNode(s)); return; }
      const sel = document.createElement("select"); sel.className = "story-select";
      sel.innerHTML = `<option value="">…</option>` + s.options.map((o) => `<option>${esc(o)}</option>`).join("");
      const mark = () => { sel.className = "story-select ok"; sel.value = s.answer; sel.disabled = true; };
      if (E.state.done[s.id]) mark();
      sel.onchange = () => { if (!sel.value) return; if (sel.value === s.answer) { mark(); E.markDone(s.id); } else { sel.className = "story-select err"; E.toast("Подсказка: " + s.rule); } };
      box.appendChild(sel);
    });
    h.appendChild(box);
    const act = document.createElement("div"); act.className = "ex-actions";
    act.innerHTML = `<button type="button" class="speak-btn">🔊 Прослушать текст</button>`;
    act.firstChild.onclick = () => E.speak(b.fullTextForSpeech);
    h.appendChild(act);
    const q = document.createElement("div"); q.style.marginTop = "14px"; h.appendChild(q);
    E.choiceEx(q, b.comprehension.map(prepChoice));
  }

  const prepChoice = (i) => ({
    id: i.id, options: i.options, answer: i.answer, rule: i.rule,
    prompt: i.prompt || (i.q ? `<b>${esc(i.q)}</b>` : `${esc(i.before)} <b>___</b> ${esc(i.after || "")}`)
  });

  R.generic = (card, st) => {
    if (st.theoryHtml) card.insertAdjacentHTML("beforeend", st.theoryHtml);
    (st.blocks || []).forEach((b, bi) => {
      let ids = [];
      if (b.kind === "story") ids = [...b.segments.filter((s) => typeof s !== "string").map((s) => s.id), ...(b.comprehension || []).map((i) => i.id)];
      else if (b.kind !== "tabs") ids = (b.items || []).map((i) => i.id);
      const h = addSection(card, b.title, b.desc, ids.length ? `${st.id}_b${bi}` : "", ids);
      if (b.kind === "bucket") E.bucketEx(h, b);
      else if (b.kind === "choice") E.choiceEx(h, b.items.map(prepChoice));
      else if (b.kind === "input") E.inputEx(h, b.items);
      else if (b.kind === "builder") E.builderEx(h, b.items);
      else if (b.kind === "tabs") tabsBlock(h, b.items);
      else if (b.kind === "errors") errorsBlock(h, b.items);
      else if (b.kind === "story") storyBlock(h, b);
    });
  };
})();
