// Present Simple — вариант Middle (9–11 классы), 60 минут
// Сквозная идея: от формы к смыслу — «Present Simple это не только про привычки».
window.LESSON_DATA = {
  key: "ps_middle_v1",
  stages: [
    {
      id: "m-warmup", num: 1, type: "theory", typeLabel: "Разминка • 5 мин",
      title: "Где живёт Present Simple?", subtitle: "Семь ролей одного времени — карта всего урока", durationMin: 5,
      teacherHint: `<p>Цель: показать, что Present Simple — не только «привычки». Эта карта ролей повторяется в уроке: формы → наречия → вопросы → «неожиданные» роли → контраст с Present Continuous.</p><ul><li>Дайте ученику 1 минуту прочитать таблицу, затем он сортирует предложения.</li><li>Спорные случаи (<em>Honey never goes bad</em>) — повод обсудить: это факт или привычка?</li></ul>`,
      theoryHtml: `<div class="callout">Present Simple описывает то, что <b>верно в целом</b>, а не то, что происходит «прямо сейчас».</div>
        <table class="grammar-table"><tr><th>Роль</th><th>Пример</th></tr>
        <tr><td>1. Привычки и рутина</td><td>I go to the gym twice a week.</td></tr>
        <tr><td>2. Факты и законы природы</td><td>Water boils at 100°C.</td></tr>
        <tr><td>3. Расписания (будущее!)</td><td>The train leaves at 18:40.</td></tr>
        <tr><td>4. Состояния, чувства, мнения</td><td>I know him. She loves jazz. It belongs to me.</td></tr>
        <tr><td>5. Рассказ: сюжет, комментарий, заголовки</td><td>In the film, the hero finds a map.</td></tr>
        <tr><td>6. Инструкции</td><td>First you open the file, then you click Save.</td></tr>
        <tr><td>7. Будущее после when / if / as soon as</td><td>I'll call you when I get home.</td></tr></table>`,
      blocks: [{
        kind: "bucket", title: "Задание 1. К какой роли относится предложение?",
        desc: "Нажми на предложение, затем на нужную коробку.",
        buckets: [
          { id: "habit", title: "🔁 Привычка", hint: "Что происходит регулярно" },
          { id: "fact", title: "🔬 Факт", hint: "Верно всегда" },
          { id: "time", title: "🚆 Расписание", hint: "Запланированное будущее" },
          { id: "story", title: "📖 Рассказ / сюжет", hint: "Комментарий, пересказ" }
        ],
        items: [
          { id: "w1", text: "My brother goes jogging every morning.", bucket: "habit" },
          { id: "w2", text: "She usually has tea after dinner.", bucket: "habit" },
          { id: "w3", text: "I walk the dog before school.", bucket: "habit" },
          { id: "w4", text: "The Earth goes round the Sun.", bucket: "fact" },
          { id: "w5", text: "Water freezes at 0°C.", bucket: "fact" },
          { id: "w6", text: "Honey never goes bad.", bucket: "fact" },
          { id: "w7", text: "The film starts at 7.30 tomorrow.", bucket: "time" },
          { id: "w8", text: "Our flight leaves at dawn on Friday.", bucket: "time" },
          { id: "w9", text: "The train to Kazan departs at 18:40.", bucket: "time" },
          { id: "w10", text: "In the book, the hero finds a secret door.", bucket: "story" },
          { id: "w11", text: "Ronaldo passes to Messi, and he shoots!", bucket: "story" },
          { id: "w12", text: "In the final scene the detective catches the thief.", bucket: "story" }
        ]
      }]
    },

    {
      id: "m-forms", num: 2, type: "theory", typeLabel: "Теория №1 • 5 мин",
      title: "Формы: одно -s на предложение", subtitle: "Утверждение, отрицание, вопрос и орфография", durationMin: 5,
      teacherHint: `<p>Быстрое повторение базы. Главная мысль для старшеклассников: <b>в предложении «живёт» только одно -s</b> — либо на глаголе, либо в does. Это объясняет и <em>doesn't play</em>, и <em>Does she play?</em>, и далее вопросы к подлежащему (<em>Who plays?</em>).</p>`,
      theoryHtml: `<table class="grammar-table"><tr><th></th><th>I / you / we / they</th><th>he / she / it</th></tr>
        <tr><td><b>+</b></td><td>I work</td><td>He work<span class="hl-amber">s</span></td></tr>
        <tr><td><b>−</b></td><td>I <span class="hl-rose">don't</span> work</td><td>He <span class="hl-rose">doesn't</span> work</td></tr>
        <tr><td><b>?</b></td><td><span class="hl-blue">Do</span> you work?</td><td><span class="hl-amber">Does</span> he work?</td></tr></table>
        <div class="callout warning"><b>Правило одного -s:</b> doesn't / does «забирает» окончание себе, поэтому после него глагол — в начальной форме: <i>He doesn't work</i>, а не <s>He doesn't works</s>.</div>
        <table class="grammar-table"><tr><th>Орфография 3-го лица</th><th>Примеры</th></tr>
        <tr><td>обычно +s</td><td>work → works, enjoy → enjoys (гласная + y)</td></tr>
        <tr><td>-s, -ss, -sh, -ch, -x, -o → +es</td><td>pass → passes, teach → teaches, fix → fixes, go → goes, do → does</td></tr>
        <tr><td>согласная + y → ies</td><td>carry → carries, cry → cries</td></tr>
        <tr><td>исключение</td><td>have → <b>has</b></td></tr></table>
        <div class="callout">Произношение окончания: <b>[s]</b> после глухих (stops, works) • <b>[z]</b> после звонких и гласных (plays, begins) • <b>[ɪz]</b> после шипящих (washes, teaches, fixes).</div>`,
      blocks: [{
        kind: "tabs", title: "Три формы одной фразы (нажми вкладку — услышишь)",
        items: [
          { tabs: [{ label: "+", text: "She studies law at university." }, { label: "−", text: "She doesn't study law at university." }, { label: "?", text: "Does she study law at university?" }], note: "Одно -s: в утверждении оно на глаголе, в отрицании и вопросе — в does." },
          { tabs: [{ label: "+", text: "They live near the station." }, { label: "−", text: "They don't live near the station." }, { label: "?", text: "Do they live near the station?" }], note: "They — как и I/you/we, форма без -s." },
          { tabs: [{ label: "+", text: "The shop has a sale." }, { label: "−", text: "The shop doesn't have a sale." }, { label: "?", text: "Does the shop have a sale?" }], note: "Ловушка: has возвращается в have после doesn't / does." }
        ]
      }]
    },

    {
      id: "m-forms-practice", num: 3, type: "practice", typeLabel: "Практика №1 • 6 мин",
      title: "Тренируем формы", subtitle: "Орфография, произношение, отрицания", durationMin: 6,
      teacherHint: `<p>Темп: орфография — 2 мин, произношение — 1,5 мин, отрицания — 2,5 мин. Если ученик ошибается в <em>has/does</em> — вернитесь к «правилу одного -s».</p>`,
      blocks: [
        {
          kind: "input", title: "Упражнение 3A. He / She / It + глагол", desc: "Впиши форму 3-го лица единственного числа.",
          items: [
            { id: "sp1", prompt: "<b>carry</b> → {{input}}", answers: ["carries"], rule: "Согласная r + y → ies." },
            { id: "sp2", prompt: "<b>pass</b> → {{input}}", answers: ["passes"], rule: "После -ss → es." },
            { id: "sp3", prompt: "<b>teach</b> → {{input}}", answers: ["teaches"], rule: "После -ch → es." },
            { id: "sp4", prompt: "<b>buy</b> → {{input}}", answers: ["buys"], rule: "Перед y стоит гласная (u) → просто +s." },
            { id: "sp5", prompt: "<b>fix</b> → {{input}}", answers: ["fixes"], rule: "После -x → es." },
            { id: "sp6", prompt: "<b>enjoy</b> → {{input}}", answers: ["enjoys"], rule: "Гласная o + y → +s." },
            { id: "sp7", prompt: "<b>cry</b> → {{input}}", answers: ["cries"], rule: "Согласная r + y → ies." },
            { id: "sp8", prompt: "<b>do</b> → {{input}}", answers: ["does"], rule: "После -o → es." }
          ]
        },
        {
          kind: "choice", title: "Упражнение 3B. Как читается окончание?", desc: "Выбери звук.",
          items: [
            { id: "pr1", prompt: "Как читается окончание: <b>stops</b>", options: ["[s]", "[z]", "[ɪz]"], answer: "[s]", rule: "После глухого [p] — [s]." },
            { id: "pr2", prompt: "Как читается окончание: <b>plays</b>", options: ["[s]", "[z]", "[ɪz]"], answer: "[z]", rule: "После гласной — [z]." },
            { id: "pr3", prompt: "Как читается окончание: <b>washes</b>", options: ["[s]", "[z]", "[ɪz]"], answer: "[ɪz]", rule: "После шипящего — [ɪz]." },
            { id: "pr4", prompt: "Как читается окончание: <b>begins</b>", options: ["[s]", "[z]", "[ɪz]"], answer: "[z]", rule: "После звонкого [n] — [z]." },
            { id: "pr5", prompt: "Как читается окончание: <b>works</b>", options: ["[s]", "[z]", "[ɪz]"], answer: "[s]", rule: "После глухого [k] — [s]." },
            { id: "pr6", prompt: "Как читается окончание: <b>teaches</b>", options: ["[s]", "[z]", "[ɪz]"], answer: "[ɪz]", rule: "После -ch — [ɪz]." }
          ]
        },
        {
          kind: "input", title: "Упражнение 3C. Сделай отрицание", desc: "Впиши помощника и глагол (не забудь «снять» -s).",
          items: [
            { id: "ng1", prompt: "<i>She studies law.</i><br>She {{input}} law.", answers: ["doesn't study", "does not study"], rule: "-s ушло в doesn't." },
            { id: "ng2", prompt: "<i>My dad fixes computers.</i><br>My dad {{input}} computers.", answers: ["doesn't fix", "does not fix"], rule: "doesn't + fix." },
            { id: "ng3", prompt: "<i>The twins have a big dog.</i><br>The twins {{input}} a big dog.", answers: ["don't have", "do not have"], rule: "The twins = they → don't have." },
            { id: "ng4", prompt: "<i>It rains a lot here.</i><br>It {{input}} a lot here.", answers: ["doesn't rain", "does not rain"], rule: "It → doesn't rain." },
            { id: "ng5", prompt: "<i>My parents do the shopping on Sundays.</i><br>My parents {{input}} the shopping on Sundays.", answers: ["don't do", "do not do"], rule: "Первое do — помощник, второе — смысловой глагол." },
            { id: "ng6", prompt: "<i>Kate goes to bed late.</i><br>Kate {{input}} to bed late.", answers: ["doesn't go", "does not go"], rule: "goes → go после doesn't." }
          ]
        }
      ]
    }
    ,
    {
      id: "m-adverbs", num: 4, type: "complex", typeLabel: "Теория + практика №2 • 9 мин",
      title: "Как часто? Наречия частотности", subtitle: "Шкала частоты, место в предложении и ловушка двойного отрицания", durationMin: 9,
      teacherHint: `<p>Три опорных факта: (1) <b>шкала</b> от always до never; (2) <b>место</b>: перед смысловым глаголом, но <b>после be</b>; (3) <b>never / hardly ever / rarely</b> уже содержат отрицание — don't не нужен. Для русскоязычных это критично: «никогда не» = <em>never</em>, а не <em>don't never</em>.</p>`,
      theoryHtml: `<table class="grammar-table"><tr><th>Частота</th><th>Слова</th></tr>
        <tr><td>100%</td><td><b>always</b></td></tr><tr><td>~80%</td><td><b>usually</b>, normally</td></tr><tr><td>~60%</td><td><b>often</b></td></tr>
        <tr><td>~40%</td><td><b>sometimes</b></td></tr><tr><td>~10%</td><td><b>rarely</b>, seldom, <b>hardly ever</b></td></tr><tr><td>0%</td><td><b>never</b></td></tr></table>
        <div class="theory-grid">
          <div class="rule-box blue"><h3>Место в предложении</h3><p>Перед смысловым глаголом:<br><i>She <b>usually</b> comes early.</i></p><p>После <b>be</b>:<br><i>He <b>is always</b> late.</i></p></div>
          <div class="rule-box amber"><h3>В конце предложения</h3><p>every day, twice a week, once a month, every other weekend, on Mondays</p><p><i>I go to training twice a week.</i></p></div>
        </div>
        <div class="callout danger">❌ I don't never eat fish. ✅ I <b>never</b> eat fish. / I don't <b>ever</b> eat fish.<br>Вопрос о частоте: <b>How often</b> do you…? В вопросах — <b>ever</b>: Do you ever skip breakfast?</div>`,
      blocks: [
        {
          kind: "builder", title: "Упражнение 4A. Собери предложение", desc: "Нажимай на плитки по порядку.",
          items: [
            { id: "a1", ru: "Она обычно приходит на работу рано.", words: ["She", "usually", "comes", "to work", "early."], answer: "She usually comes to work early.", rule: "Usually — перед смысловым глаголом." },
            { id: "a2", ru: "Мы почти никогда не ужинаем поздно.", words: ["We", "hardly ever", "have", "dinner", "late."], answer: "We hardly ever have dinner late.", rule: "Hardly ever уже отрицание — don't не нужно." },
            { id: "a3", ru: "Он всегда опаздывает на уроки.", words: ["He", "is", "always", "late", "for lessons."], answer: "He is always late for lessons.", rule: "С глаголом be наречие стоит ПОСЛЕ него." },
            { id: "a4", ru: "Как часто ты ходишь в кино?", words: ["How often", "do", "you", "go", "to the cinema?"], answer: "How often do you go to the cinema?", rule: "How often + do + подлежащее + глагол." },
            { id: "a5", ru: "Мой брат никогда не ест рыбу.", words: ["My brother", "never", "eats", "fish."], answer: "My brother never eats fish.", rule: "Never + глагол с -s: само never — отрицание, а -s остаётся." },
            { id: "a6", ru: "Я хожу на тренировку два раза в неделю.", words: ["I", "go", "to training", "twice a week."], answer: "I go to training twice a week.", rule: "Выражения частоты (twice a week) — в конце." }
          ]
        },
        {
          kind: "choice", title: "Упражнение 4B. Выбери верный вариант", desc: "",
          items: [
            { id: "b1", q: "Выбери верное предложение.", options: ["They don't never watch TV.", "They never watch TV.", "They never don't watch TV."], answer: "They never watch TV.", rule: "Never уже содержит отрицание." },
            { id: "b2", q: "Выбери верное предложение.", options: ["He sometimes is hungry at night.", "He is sometimes hungry at night.", "Sometimes is he hungry at night."], answer: "He is sometimes hungry at night.", rule: "После be." },
            { id: "b3", q: "Какое выражение значит «почти никогда»?", options: ["hardly ever", "ever", "usually"], answer: "hardly ever", rule: "Hardly ever ≈ almost never." },
            { id: "b4", q: "___ do you visit your grandparents? — Every other weekend.", options: ["How often", "How long", "How much"], answer: "How often", rule: "Спрашиваем о частоте." },
            { id: "b5", before: "Do you", after: "go to the theatre?", options: ["ever", "never", "always"], answer: "ever", rule: "В вопросах используем ever." }
          ]
        }
      ]
    },

    {
      id: "m-questions", num: 5, type: "complex", typeLabel: "Теория + практика №3 • 9 мин",
      title: "Все виды вопросов", subtitle: "Общие, специальные, к подлежащему, tags и косвенные вопросы", durationMin: 9,
      teacherHint: `<p>Ключевое открытие урока: <b>в вопросе к подлежащему нет do/does</b> (<em>Who lives here?</em>), потому что вопросительное слово само — подлежащее. Для tag questions: положительное утверждение → отрицательный tag и наоборот; помощник тот же, что в предложении. В косвенном вопросе — прямой порядок слов и никакого do.</p>`,
      theoryHtml: `<table class="grammar-table"><tr><th>Тип</th><th>Схема</th><th>Пример</th></tr>
        <tr><td>Общий</td><td>Do/Does + подлежащее + V</td><td>Does she like jazz?</td></tr>
        <tr><td>Специальный</td><td>Wh- + do/does + подлежащее + V</td><td>Where do they live?</td></tr>
        <tr><td>К подлежащему</td><td>Who / What + V<span class="hl-amber">s</span> (<b>без do</b>)</td><td>Who lives here? What happens next?</td></tr>
        <tr><td>Предлог в конце</td><td>Wh- + do + подлежащее + V + предлог</td><td>Who do you sit next to?</td></tr>
        <tr><td>Отрицательный</td><td>Doesn't/Don't + подлежащее + V</td><td>Doesn't she speak French?</td></tr>
        <tr><td>Tag question</td><td>утверждение, + противоположный tag</td><td>Tom plays well, doesn't he?</td></tr>
        <tr><td>Косвенный</td><td>фраза + wh- + <b>прямой порядок</b></td><td>Do you know where he lives?</td></tr></table>
        <div class="callout warning">Вопрос к подлежащему: <b>Who</b> = he/she, поэтому глагол получает -s: <i>Who <b>wants</b> tea?</i> Но: <i>Who do you want to see?</i> (вопрос к дополнению — do нужен).</div>`,
      blocks: [
        {
          kind: "tabs", title: "Послушай и сравни",
          items: [
            { title: "Вопрос к подлежащему и к дополнению", tabs: [{ label: "К подлежащему", text: "Who lives in this flat?", note: "Нет do: Who — подлежащее." }, { label: "К дополнению", text: "Who do you live with?", note: "Здесь do нужен: Who — дополнение." }] },
            { title: "Tag questions", tabs: [{ label: "+ , −", text: "Tom plays the guitar, doesn't he?" }, { label: "− , +", text: "You don't like coffee, do you?" }], note: "Знак tag-а противоположен знаку утверждения." },
            { title: "Косвенный вопрос", tabs: [{ label: "Прямой", text: "Where does he live?" }, { label: "Косвенный", text: "Do you know where he lives?", note: "Прямой порядок слов, do/does исчезают, -s возвращается." }] }
          ]
        },
        {
          kind: "builder", title: "Упражнение 5A. Собери вопрос", desc: "",
          items: [
            { id: "q1", ru: "Кто живёт в этой квартире?", words: ["Who", "lives", "in", "this flat?"], answer: "Who lives in this flat?", rule: "Вопрос к подлежащему — без do, глагол с -s." },
            { id: "q2", ru: "Рядом с кем ты сидишь?", words: ["Who", "do", "you", "sit", "next to?"], answer: "Who do you sit next to?", rule: "Предлог уходит в конец." },
            { id: "q3", ru: "Твой брат не любит футбол, да?", words: ["Your brother", "doesn't like", "football,", "does he?"], answer: "Your brother doesn't like football, does he?", rule: "Отрицание → положительный tag." },
            { id: "q4", ru: "Ты знаешь, где он живёт?", words: ["Do you know", "where", "he", "lives?"], answer: "Do you know where he lives?", rule: "Косвенный вопрос — прямой порядок слов." },
            { id: "q5", ru: "Разве она не говорит по-французски?", words: ["Doesn't", "she", "speak", "French?"], answer: "Doesn't she speak French?", rule: "Отрицательный вопрос." },
            { id: "q6", ru: "Что происходит в конце фильма?", words: ["What", "happens", "at the end", "of the film?"], answer: "What happens at the end of the film?", rule: "What — подлежащее, do не нужен." }
          ]
        },
        {
          kind: "choice", title: "Упражнение 5B. Выбери верный вариант", desc: "",
          items: [
            { id: "r1", before: "Tom plays the guitar,", after: "?", options: ["doesn't he", "does he", "isn't he"], answer: "doesn't he", rule: "Утверждение → отрицательный tag с тем же помощником." },
            { id: "r2", before: "Who", after: "the window every morning?", options: ["opens", "does open", "open"], answer: "opens", rule: "Вопрос к подлежащему: без do, с -s." },
            { id: "r3", before: "What", after: "your sister do on Sundays?", options: ["does", "do", "is"], answer: "does", rule: "Your sister = she → does." },
            { id: "r4", before: "You don't like coffee,", after: "?", options: ["do you", "don't you", "are you"], answer: "do you", rule: "Отрицание → положительный tag." },
            { id: "r5", before: "I wonder what time the shop", after: ".", options: ["opens", "does open", "open"], answer: "opens", rule: "Косвенный вопрос — без does, -s возвращается." },
            { id: "r6", q: "Выбери верный вопрос.", options: ["Who does want tea?", "Who wants tea?", "Who want tea?"], answer: "Who wants tea?", rule: "Who — подлежащее: do не нужен." }
          ]
        }
      ]
    },

    {
      id: "m-uses", num: 6, type: "complex", typeLabel: "Теория + практика №4 • 8 мин",
      title: "Present Simple за пределами рутины", subtitle: "Расписания, факты, сюжеты, инструкции и будущее после when / if", durationMin: 8,
      teacherHint: `<p>Возвращаемся к карте из разминки. Главная «неожиданность» для учеников: в придаточных времени и условия после <b>when, if, as soon as, until, before, unless</b> будущее выражается Present Simple, а <b>will</b> — только в главной части.</p>`,
      theoryHtml: `<div class="callout"><b>Золотое правило:</b> после when / as soon as / until / before / if / unless — <b>Present Simple</b>, даже если речь о будущем.<br>❌ I'll call you when I <s>will get</s> home. ✅ I'll call you when I <b>get</b> home.</div>`,
      blocks: [
        {
          kind: "tabs", title: "Роли Present Simple",
          items: [{
            tabs: [
              { label: "Факты", text: "Water boils at 100 degrees.", note: "Законы природы и общеизвестные факты." },
              { label: "Расписание", text: "The train leaves at six forty.", note: "Запланированные события по расписанию — даже про будущее." },
              { label: "Рассказ", text: "In the film, the hero finds a map.", note: "Пересказ сюжета, спортивный комментарий, заголовки." },
              { label: "Инструкции", text: "First you open the file, then you click Save.", note: "Объяснение, как что-то делать." },
              { label: "Будущее", text: "I'll call you when I get home.", note: "После when / if / as soon as." }
            ]
          }]
        },
        {
          kind: "choice", title: "Упражнение 6A. Выбери форму", desc: "",
          items: [
            { id: "u1", before: "I'll tell her the news as soon as she", after: "here.", options: ["comes", "will come"], answer: "comes", rule: "После as soon as — Present Simple." },
            { id: "u2", before: "If it", after: "tomorrow, we'll stay at home.", options: ["rains", "will rain"], answer: "rains", rule: "После if — Present Simple." },
            { id: "u3", before: "We won't start until the teacher", after: ".", options: ["arrives", "will arrive"], answer: "arrives", rule: "После until — Present Simple." },
            { id: "u4", before: "Call me before you", after: "the house.", options: ["leave", "will leave"], answer: "leave", rule: "После before — Present Simple." },
            { id: "u5", before: "The concert", after: "at 7.30 on Friday.", options: ["starts", "start"], answer: "starts", rule: "Расписание, 3-е лицо → starts." },
            { id: "u6", before: "In the story, the princess", after: "the dragon.", options: ["defeat", "defeats"], answer: "defeats", rule: "Пересказ сюжета, she → defeats." }
          ]
        },
        {
          kind: "input", title: "Упражнение 6B. Поставь глагол в нужную форму", desc: "",
          items: [
            { id: "v1", prompt: "Our train {{input}} (leave) at 9.15 tomorrow.", answers: ["leaves"], rule: "Расписание." },
            { id: "v2", prompt: "Water {{input}} (freeze) at 0°C.", answers: ["freezes"], rule: "Факт; -es после z." },
            { id: "v3", prompt: "When I {{input}} (see) him, I'll give him your book.", answers: ["see"], rule: "После when — Present Simple." },
            { id: "v4", prompt: "In Chapter 3, Harry {{input}} (open) the door.", answers: ["opens"], rule: "Пересказ сюжета." },
            { id: "v5", prompt: "He {{input}} (not / come) unless you invite him.", answers: ["doesn't come", "does not come"], rule: "После unless — Present Simple; отрицание с doesn't." }
          ]
        }
      ]
    }
    ,
    {
      id: "m-contrast", num: 7, type: "complex", typeLabel: "Теория + практика №5 • 8 мин",
      title: "Present Simple или Present Continuous?", subtitle: "Глаголы состояния, глаголы с двумя значениями и «вечные» жалобы", durationMin: 8,
      teacherHint: `<p>Контраст — самая частая ошибка на экзаменах. Опорная схема: <b>Simple</b> = в целом, постоянно, регулярно; <b>Continuous</b> = сейчас, временно, в процессе. Глаголы состояния (know, love, want, belong, understand) обычно не употребляются в Continuous. Глаголы think/have/taste/see меняют значение.</p>`,
      theoryHtml: `<div class="theory-grid">
          <div class="rule-box blue"><h3>Present Simple</h3><p>в целом • регулярно • постоянно</p><p><i>She cooks dinner every day.</i></p><p>Сигналы: always, usually, every…, often, never</p></div>
          <div class="rule-box amber"><h3>Present Continuous</h3><p>сейчас • временно • в процессе</p><p><i>She is cooking dinner now.</i></p><p>Сигналы: now, at the moment, today, Look!, Listen!</p></div>
        </div>
        <div class="callout danger">Глаголы состояния обычно без -ing: <b>know, understand, love, hate, want, need, belong, believe, seem</b>.<br>❌ I am knowing him. ✅ I <b>know</b> him.</div>`,
      blocks: [
        {
          kind: "tabs", title: "Один глагол — два значения",
          items: [
            { title: "think", tabs: [{ label: "Simple (мнение)", text: "I think it's a good idea." }, { label: "Continuous (процесс)", text: "I'm thinking about my holiday." }] },
            { title: "have", tabs: [{ label: "Simple (владеть)", text: "She has a big family." }, { label: "Continuous (действие)", text: "She is having lunch." }] },
            { title: "Раздражение: always + Continuous", tabs: [{ label: "Нейтрально", text: "He always loses his keys." }, { label: "С эмоцией", text: "He is always losing his keys!", note: "Always + Continuous выражает раздражение." }] }
          ]
        },
        {
          kind: "choice", title: "Упражнение 7A. Simple или Continuous?", desc: "Смотри на сигнальные слова.",
          items: [
            { id: "w1c", before: "Shh! The baby", after: ".", options: ["sleeps", "is sleeping"], answer: "is sleeping", rule: "Shh! — действие происходит сейчас." },
            { id: "w2c", before: "My mother", after: "in a hospital.", options: ["works", "is working"], answer: "works", rule: "Постоянная работа." },
            { id: "w3c", before: "I", after: "what you mean.", options: ["understand", "am understanding"], answer: "understand", rule: "Глагол состояния." },
            { id: "w4c", before: "Right now I", after: "a book about space.", options: ["read", "am reading"], answer: "am reading", rule: "Right now — Continuous." },
            { id: "w5c", before: "She", after: "a lot of cousins.", options: ["has", "is having"], answer: "has", rule: "Have = «иметь» — состояние." },
            { id: "w6c", before: "Water", after: "at 100°C.", options: ["boils", "is boiling"], answer: "boils", rule: "Факт." },
            { id: "w7c", before: "Look! It", after: "outside.", options: ["snows", "is snowing"], answer: "is snowing", rule: "Look! — прямо сейчас." },
            { id: "w8c", before: "This soup", after: "delicious.", options: ["tastes", "is tasting"], answer: "tastes", rule: "Taste = «иметь вкус» — состояние." }
          ]
        }
      ]
    },

    {
      id: "m-detective", num: 8, type: "complex", typeLabel: "Практика №6 • 5 мин",
      title: "Детектив ошибок и рассказ про Анну", subtitle: "Типичные ошибки русскоязычных учеников и текст на всё изученное", durationMin: 5,
      teacherHint: `<p>Шесть ошибок — это «хит-парад» русскоязычных учеников. После исправления попросите ученика сформулировать правило своими словами. Текст про Анну — последняя тренировка перед тестом.</p>`,
      blocks: [
        {
          kind: "errors", title: "Упражнение 8A. Найди и исправь ошибку", desc: "Нажми на слово с ошибкой, потом выбери верный вариант.",
          items: [
            { id: "e1", tokens: ["She", "don't", "know", "the", "answer."], errIndex: 1, fixOptions: ["doesn't", "isn't", "no"], fixAnswer: "doesn't", rule: "She → doesn't." },
            { id: "e2", tokens: ["Does", "your", "brother", "plays", "chess?"], errIndex: 3, fixOptions: ["play", "playing", "to play"], fixAnswer: "play", rule: "После does глагол без -s." },
            { id: "e3", tokens: ["Who", "live", "in", "this", "flat?"], errIndex: 1, fixOptions: ["lives", "does live", "lived"], fixAnswer: "lives", rule: "Who — подлежащее: без do, глагол с -s." },
            { id: "e4", tokens: ["I", "don't", "never", "eat", "fish."], errIndex: 2, fixOptions: ["ever", "always", "no"], fixAnswer: "ever", rule: "Never уже отрицание; после don't нужно ever." },
            { id: "e5", tokens: ["I'll call you", "as soon as", "I", "will get", "home."], errIndex: 3, fixOptions: ["get", "am get", "gets"], fixAnswer: "get", rule: "После as soon as — Present Simple." },
            { id: "e6", tokens: ["He", "likes", "tea,", "don't", "he?"], errIndex: 3, fixOptions: ["doesn't", "isn't", "didn't"], fixAnswer: "doesn't", rule: "He likes → tag doesn't he." }
          ]
        },
        {
          kind: "story", title: "Упражнение 8B. Рассказ «Anna's Day»", desc: "Выбери верные формы, затем ответь на вопросы.",
          segments: [
            "Anna is nineteen and she ",
            { id: "st1", options: ["study", "studies"], answer: "studies", rule: "she → studies" },
            " International Relations in Moscow. Her day ",
            { id: "st2", options: ["begin", "begins"], answer: "begins", rule: "Her day = it → begins" },
            " at six, but she ",
            { id: "st3", options: ["don't", "doesn't"], answer: "doesn't", rule: "she → doesn't" },
            " need an alarm clock: her cat ",
            { id: "st4", options: ["wake", "wakes"], answer: "wakes", rule: "Her cat = it → wakes" },
            " her up every morning. Her lectures ",
            { id: "st5", options: ["start", "starts"], answer: "start", rule: "lectures = they → start" },
            " at nine. When her last lecture ",
            { id: "st6", options: ["finishes", "will finish"], answer: "finishes", rule: "После when — Present Simple" },
            ", she usually has lunch with friends. Her friends ",
            { id: "st7", options: ["think", "are thinking"], answer: "think", rule: "Мнение — глагол состояния" },
            " she works too hard, but she ",
            { id: "st8", options: ["loves", "is loving"], answer: "loves", rule: "love — глагол состояния" },
            " her studies."
          ],
          fullTextForSpeech: "Anna is nineteen and she studies International Relations in Moscow. Her day begins at six, but she doesn't need an alarm clock: her cat wakes her up every morning. Her lectures start at nine. When her last lecture finishes, she usually has lunch with friends. Her friends think she works too hard, but she loves her studies.",
          comprehension: [
            { id: "qa1", q: "Why doesn't Anna need an alarm clock?", options: ["Her cat wakes her up.", "She wakes up at noon."], answer: "Her cat wakes her up.", rule: "...her cat wakes her up every morning." },
            { id: "qa2", q: "When do Anna's lectures start?", options: ["At nine.", "At six."], answer: "At nine.", rule: "Her lectures start at nine." },
            { id: "qa3", q: "Does Anna dislike her studies?", options: ["No, she doesn't.", "Yes, she does."], answer: "No, she doesn't.", rule: "...she loves her studies." }
          ]
        }
      ]
    },

    {
      id: "m-final", num: 9, type: "test", typeLabel: "Итоговый тест • 6 мин",
      title: "Итоговый тест и диплом", subtitle: "12 вопросов по всей теме", durationMin: 6,
      teacherHint: `<p>Тест без подсказок. После проверки разберите ошибки: каждая привязана к этапу урока (формы, наречия, вопросы, расписания и клаузы, контраст).</p>`,
      questions: [
        { id: "mf1", q: "1. He ___ hard to pass the exam.", options: ["tryes", "tries", "trys"], answer: "tries", rule: "Согласная r + y → ies." },
        { id: "mf2", q: "2. ___ your parents often travel abroad?", options: ["Do", "Does", "Are"], answer: "Do", rule: "Your parents = they → Do." },
        { id: "mf3", q: "3. ___ the plants when you are away?", options: ["Who waters", "Who does water", "Who water"], answer: "Who waters", rule: "Вопрос к подлежащему: без do, с -s." },
        { id: "mf4", q: "4. Your sister doesn't eat meat, ___?", options: ["does she", "doesn't she", "is she"], answer: "does she", rule: "Отрицание → положительный tag." },
        { id: "mf5", q: "5. Выбери верное предложение.", options: ["She is usually late for lessons.", "She usually is late for lessons.", "She late usually is."], answer: "She is usually late for lessons.", rule: "Наречие после be." },
        { id: "mf6", q: "6. Выбери верное предложение.", options: ["I never don't eat fish.", "I don't never eat fish.", "I never eat fish."], answer: "I never eat fish.", rule: "Never — уже отрицание." },
        { id: "mf7", q: "7. The film ___ at 8.15 tonight.", options: ["start", "starts", "is start"], answer: "starts", rule: "Расписание, 3-е лицо." },
        { id: "mf8", q: "8. I'll text you as soon as I ___ there.", options: ["will get", "get", "am getting"], answer: "get", rule: "После as soon as — Present Simple." },
        { id: "mf9", q: "9. I ___ the answer.", options: ["am knowing", "know", "knows"], answer: "know", rule: "Know — глагол состояния." },
        { id: "mf10", q: "10. Look! The baby ___.", options: ["sleeps", "is sleeping", "sleep"], answer: "is sleeping", rule: "Look! — действие сейчас." },
        { id: "mf11", q: "11. Выбери верный вопрос.", options: ["Do you know where he lives?", "Do you know where does he live?", "Do you know where lives he?"], answer: "Do you know where he lives?", rule: "Косвенный вопрос — прямой порядок слов." },
        { id: "mf12", q: "12. In the novel, the hero ___ his best friend.", options: ["betrays", "betrayed", "is betray"], answer: "betrays", rule: "Пересказ сюжета — Present Simple." }
      ]
    }
  ]
};
