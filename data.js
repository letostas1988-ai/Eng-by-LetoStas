// Методические материалы и задания для урока по теме Present Simple (4 класс, 60 минут)

window.LESSON_DATA = {
  vocab: [
    { en: "wake up", ru: "просыпаться", emoji: "⏰", example: "I wake up at 7 o'clock." },
    { en: "have breakfast", ru: "завтракать", emoji: "🥣", example: "She has breakfast at 7:30." },
    { en: "go to school", ru: "ходить в школу", emoji: "🎒", example: "We go to school on weekdays." },
    { en: "do homework", ru: "делать домашнее задание", emoji: "📚", example: "He does his homework in the afternoon." },
    { en: "play football", ru: "играть в футбол", emoji: "⚽", example: "They play football after school." },
    { en: "watch TV", ru: "смотреть телевизор", emoji: "📺", example: "My dad watches TV in the evening." },
    { en: "wash hands", ru: "мыть руки", emoji: "🧼", example: "Tom washes his hands before lunch." },
    { en: "read books", ru: "читать книги", emoji: "📖", example: "Ann reads books every day." }
  ],

  stages: [
    {
      id: "intro",
      num: 1,
      type: "intro",
      typeLabel: "Введение • 5 мин",
      title: "Зачем нужен Present Simple?",
      subtitle: "Привычки, распорядок дня и слова-спутники",
      durationMin: 5,
      teacherHint: `
        <p><strong>Цель этапа (5 мин):</strong> показать ученику на понятных жизненных примерах, когда мы используем Present Simple.</p>
        <ul>
          <li>Попросите ученика вслух прочитать 3–4 карточки лексики (или нажмите кнопку 🔊) и сказать о себе: <em>«I wake up at...», «I play...»</em>.</li>
          <li>Помогите уловить разницу: <strong>now</strong> (прямо сейчас — это другое время, Present Continuous) и <strong>every day / usually</strong> (обычно, регулярно — наш Present Simple).</li>
        </ul>
      `,
      markerSort: {
        title: "Задание 1. Сортировщик слов-спутников",
        desc: "Нажми на слово, а затем на нужную коробку. Определи, какие слова дружат с Present Simple (обычные, регулярные действия), а какие — ловушки из других времён!",
        buckets: [
          { id: "ps", title: "✅ Друзья Present Simple", hint: "Регулярно, обычно, каждый день" },
          { id: "trap", title: "🚫 Ловушка (другое время)", hint: "Сейчас, вчера или завтра" }
        ],
        items: [
          { id: "m1", text: "every day (каждый день)", bucket: "ps" },
          { id: "m2", text: "now (сейчас)", bucket: "trap" },
          { id: "m3", text: "always (всегда)", bucket: "ps" },
          { id: "m4", text: "yesterday (вчера)", bucket: "trap" },
          { id: "m5", text: "usually (обычно)", bucket: "ps" },
          { id: "m6", text: "often (часто)", bucket: "ps" },
          { id: "m7", text: "tomorrow (завтра)", bucket: "trap" },
          { id: "m8", text: "sometimes (иногда)", bucket: "ps" },
          { id: "m9", text: "at the moment (в этот момент)", bucket: "trap" },
          { id: "m10", text: "on Sundays (по воскресеньям)", bucket: "ps" }
        ]
      }
    },

    {
      id: "theory-aff",
      num: 2,
      type: "theory",
      typeLabel: "Теория №1 • 8 мин",
      title: "Утверждения (+) и правило хвостика -s / -es",
      subtitle: "Две команды местоимений и 4 правила правописания",
      durationMin: 8,
      teacherHint: `
        <p><strong>Цель этапа (8 мин):</strong> закрепить главный принцип российской школьной программы — деление на две «команды» и правило хвостика <strong>-s/-es</strong>.</p>
        <ul>
          <li>Обязательно обратите внимание на «скрытое» 3-е лицо ед. ч.: <em>my cat = it, Tom = he, Mum = she</em>.</li>
          <li>Поиграйте в «Лаборатории окончаний» с глаголами <strong>watch, go, study, play, have</strong>, обращая внимание на <em>play → plays</em> (гласная перед y) vs <em>study → studies</em> (согласная перед y).</li>
        </ul>
      `,
      lab: {
        subjects: [
          { label: "I (я)", type: "base", speak: "I" },
          { label: "You (ты/вы)", type: "base", speak: "You" },
          { label: "We (мы)", type: "base", speak: "We" },
          { label: "They (они)", type: "base", speak: "They" },
          { label: "He (он)", type: "s", speak: "He" },
          { label: "She (она)", type: "s", speak: "She" },
          { label: "It / My cat", type: "s", speak: "My cat" }
        ],
        verbs: [
          { base: "play", sForm: "plays", sound: "[z]", rule: "Гласная + y → просто добавляем -s (plays).", tail: "tennis" },
          { base: "read", sForm: "reads", sound: "[z]", rule: "Обычный глагол (звонкий звук в конце) → +s, читается [z].", tail: "books" },
          { base: "sleep", sForm: "sleeps", sound: "[s]", rule: "Обычный глагол (глухой звук в конце) → +s, читается [s].", tail: "at night" },
          { base: "watch", sForm: "watches", sound: "[ɪz]", rule: "Оканчивается на -ch → добавляем -es, читается [ɪz].", tail: "TV" },
          { base: "wash", sForm: "washes", sound: "[ɪz]", rule: "Оканчивается на -sh → добавляем -es, читается [ɪz].", tail: "hands" },
          { base: "go", sForm: "goes", sound: "[z]", rule: "Оканчивается на -o → добавляем -es (goes).", tail: "to school" },
          { base: "study", sForm: "studies", sound: "[z]", rule: "Согласная + y → меняем y на -ies (studies).", tail: "English" },
          { base: "have", sForm: "has", sound: "[z]", rule: "Глагол-исключение! Для he/she/it форма меняется на has.", tail: "breakfast" }
        ]
      }
    },

    {
      id: "practice-aff",
      num: 3,
      type: "practice",
      typeLabel: "Практика №1 • 8 мин",
      title: "Тренируем утверждения (+)",
      subtitle: "Кто в какой команде и как пишется окончание -s / -es",
      durationMin: 8,
      teacherHint: `
        <p><strong>Цель этапа (8 мин):</strong> отработать выбор команды и орфографию окончания -s/-es/-ies.</p>
        <ul>
          <li>В задании 3A попросите ученика объяснять вслух, почему <em>Tom and Ben = they</em>, а <em>My teacher = he/she</em>.</li>
          <li>В задании 3B особое внимание на <strong>have → has</strong>, <strong>fly → flies</strong>, <strong>play → plays</strong>.</li>
        </ul>
      `,
      ex3a: {
        title: "Упражнение 3A. Распредели по командам",
        desc: "Кликни на подлежащее, а потом выбери, какая форма глагола ему нужна: без окончания (V) или с хвостиком (V + s / es).",
        buckets: [
          { id: "base", title: "Команда 1: глагол без -s (V)", hint: "I, you, we, they или несколько предметов/людей" },
          { id: "s", title: "Команда 2: глагол с -s / -es", hint: "He, she, it или 1 человек / 1 животное" }
        ],
        items: [
          { id: "s1", text: "My sister (моя сестра)", bucket: "s" },
          { id: "s2", text: "Tom and Ben (Том и Бен)", bucket: "base" },
          { id: "s3", text: "The dog (собака)", bucket: "s" },
          { id: "s4", text: "You and I (ты и я)", bucket: "base" },
          { id: "s5", text: "My teacher (мой учитель)", bucket: "s" },
          { id: "s6", text: "Cats (кошки)", bucket: "base" },
          { id: "s7", text: "His dad (его папа)", bucket: "s" },
          { id: "s8", text: "We (мы)", bucket: "base" }
        ]
      },
      ex3b: {
        title: "Упражнение 3B. Напиши форму для He / She / It",
        desc: "Впиши глагол с правильным окончанием для 3-го лица единственного числа (he / she / it).",
        items: [
          { id: "v1", base: "play", answer: "plays", hint: "гласная a + y → просто +s" },
          { id: "v2", base: "watch", answer: "watches", hint: "после -ch добавляем -es" },
          { id: "v3", base: "go", answer: "goes", hint: "после -o добавляем -es" },
          { id: "v4", base: "study", answer: "studies", hint: "согласная d + y → y меняется на ies" },
          { id: "v5", base: "wash", answer: "washes", hint: "после -sh добавляем -es" },
          { id: "v6", base: "have", answer: "has", hint: "особый глагол-исключение: have → has" },
          { id: "v7", base: "fly", answer: "flies", hint: "согласная l + y → y меняется на ies" },
          { id: "v8", base: "fix", answer: "fixes", hint: "после -x добавляем -es" },
          { id: "v9", base: "do", answer: "does", hint: "после -o добавляем -es" },
          { id: "v10", base: "read", answer: "reads", hint: "обычный глагол → просто +s" }
        ]
      },
      ex3c: {
        title: "Упражнение 3C. Выбери правильный глагол в предложении",
        desc: "Сначала посмотри на подлежащее (кто делает действие?), потом выбери форму глагола.",
        items: [
          {
            id: "c1",
            before: "My friend Max",
            after: "football every Sunday.",
            options: ["play", "plays"],
            answer: "plays",
            rule: "Max = he (один мальчик), значит нужен хвостик -s: plays."
          },
          {
            id: "c2",
            before: "The boys usually",
            after: "breakfast at 8 o'clock.",
            options: ["have", "has"],
            answer: "have",
            rule: "The boys = they (множественное число), поэтому оставляем have."
          },
          {
            id: "c3",
            before: "Our cat",
            after: "green eyes and a long tail.",
            options: ["have", "has"],
            answer: "has",
            rule: "Our cat = it (одна кошка), используем форму has."
          },
          {
            id: "c4",
            before: "Ann and Kate",
            after: "to school together.",
            options: ["go", "goes"],
            answer: "go",
            rule: "Ann and Kate = they (их двое!), поэтому окончание -es не нужно."
          },
          {
            id: "c5",
            before: "My mum often",
            after: "cartoons with me.",
            options: ["watch", "watches"],
            answer: "watches",
            rule: "My mum = she, глагол на -ch получает -es: watches."
          },
          {
            id: "c6",
            before: "A little bird",
            after: "high in the sky.",
            options: ["fly", "flies"],
            answer: "flies",
            rule: "A little bird = it, согласная + y меняется на -ies: flies."
          }
        ]
      }
    },

    {
      id: "theory-neg",
      num: 4,
      type: "theory",
      typeLabel: "Теория №2 • 6 мин",
      title: "Отрицания (-): магия don't и doesn't",
      subtitle: "Почему буква -s исчезает и как работает слово never",
      durationMin: 6,
      teacherHint: `
        <p><strong>Цель этапа (6 мин):</strong> предотвратить самую частую ошибку 4 класса — <em>«He doesn't plays»</em> и <em>«He don't like»</em>.</p>
        <ul>
          <li>Используйте метафору «магнита»: помощник <strong>does</strong> как магнит притягивает букву <strong>-s</strong> к себе, поэтому основной глагол остаётся «голеньким» (без -s)!</li>
          <li>Обязательно проговорите: <em>She has a bike → She doesn't <strong>have</strong> a bike</em>.</li>
          <li>Обратите внимание на <strong>never</strong>: в русском языке говорят «Я никогда не ем», а в английском нельзя ставить два «не» — только <em>I never eat</em>!</li>
        </ul>
      `,
      magnetExamples: [
        {
          id: "neg1",
          aff: "I play tennis.",
          neg: "I don't play tennis.",
          who: "Команда I/you/we/they → помощник do + not = don't",
          note: "У глагола ничего не меняется."
        },
        {
          id: "neg2",
          aff: "He plays tennis.",
          neg: "He doesn't play tennis.",
          who: "Команда he/she/it → помощник does + not = doesn't",
          note: "Внимание! Помощник doesn't забрал букву -s к себе. Пишем play (БЕЗ -s)!"
        },
        {
          id: "neg3",
          aff: "She watches TV.",
          neg: "She doesn't watch TV.",
          who: "She → doesn't + watch",
          note: "Окончание -es ушло в слово doesn't."
        },
        {
          id: "neg4",
          aff: "My cat has milk.",
          neg: "My cat doesn't have milk.",
          who: "My cat (it) → doesn't + have",
          note: "Снова важная ловушка: после doesn't глагол has возвращается в начальную форму have!"
        }
      ]
    },

    {
      id: "practice-neg",
      num: 5,
      type: "practice",
      typeLabel: "Практика №2 • 8 мин",
      title: "Тренируем отрицания (-)",
      subtitle: "Учимся выбирать don't / doesn't и снимать окончание -s",
      durationMin: 8,
      teacherHint: `
        <p><strong>Цель этапа (8 мин):</strong> автоматизировать выбор <code>don't</code> / <code>doesn't</code> и превращение утверждения в отрицание.</p>
        <ul>
          <li>В 5B попросите ученика сначала найти глагол в исходном предложении и проверить, нет ли у него хвостика <strong>-s/-es</strong> или слова <strong>has</strong>, от которого нужно избавиться.</li>
        </ul>
      `,
      ex5a: {
        title: "Упражнение 5A. Вставь don't или doesn't",
        desc: "Выбери правильного помощника для отрицания.",
        items: [
          { id: "n1", before: "I", after: "like cold soup.", options: ["don't", "doesn't"], answer: "don't", rule: "С местоимением I используем don't." },
          { id: "n2", before: "My brother", after: "go to bed early.", options: ["don't", "doesn't"], answer: "doesn't", rule: "My brother = he → doesn't." },
          { id: "n3", before: "The girls", after: "play computer games.", options: ["don't", "doesn't"], answer: "don't", rule: "The girls = they (множественное число) → don't." },
          { id: "n4", before: "Our dog", after: "eat apples.", options: ["don't", "doesn't"], answer: "doesn't", rule: "Our dog = it → doesn't." },
          { id: "n5", before: "Tim and Max", after: "watch TV in the morning.", options: ["don't", "doesn't"], answer: "don't", rule: "Tim and Max = they → don't." },
          { id: "n6", before: "Anna", after: "speak French.", options: ["don't", "doesn't"], answer: "doesn't", rule: "Anna = she → doesn't." },
          { id: "n7", before: "You", after: "live in London.", options: ["don't", "doesn't"], answer: "don't", rule: "С местоимением you используем don't." },
          { id: "n8", before: "It", after: "snow in summer.", options: ["don't", "doesn't"], answer: "doesn't", rule: "С местоимением it используем doesn't." }
        ]
      },
      ex5b: {
        title: "Упражнение 5B. Переделай в отрицание (не забудь снять -s!)",
        desc: "Напиши только пропущенную часть (помощник don't/doesn't + глагол в правильной форме).",
        items: [
          {
            id: "tr1",
            source: "He plays chess.",
            before: "He",
            after: "chess.",
            answers: ["doesn't play", "does not play"],
            rule: "doesn't забрал букву -s у глагола plays → doesn't play."
          },
          {
            id: "tr2",
            source: "We like rainy days.",
            before: "We",
            after: "rainy days.",
            answers: ["don't like", "do not like"],
            rule: "С местоимением we используем don't like."
          },
          {
            id: "tr3",
            source: "She watches cartoons.",
            before: "She",
            after: "cartoons.",
            answers: ["doesn't watch", "does not watch"],
            rule: "doesn't + чистый глагол watch (убираем -es!)."
          },
          {
            id: "tr4",
            source: "Tom goes to the park.",
            before: "Tom",
            after: "to the park.",
            answers: ["doesn't go", "does not go"],
            rule: "Tom = he → doesn't go (убираем -es у goes!)."
          },
          {
            id: "tr5",
            source: "My cat has a blue ball.",
            before: "My cat",
            after: "a blue ball.",
            answers: ["doesn't have", "does not have"],
            rule: "Ловушка! После doesn't глагол has превращается обратно в have → doesn't have."
          },
          {
            id: "tr6",
            source: "They do homework at night.",
            before: "They",
            after: "homework at night.",
            answers: ["don't do", "do not do"],
            rule: "Не пугаемся двух «do»: первое (don't) — помощник, второе (do) — глагол «делать»!"
          }
        ]
      }
    },

    {
      id: "theory-q",
      num: 6,
      type: "theory",
      typeLabel: "Теория №3 • 6 мин",
      title: "Вопросы (?) и краткие ответы",
      subtitle: "Помощники Do и Does выходят на первое место",
      durationMin: 6,
      teacherHint: `
        <p><strong>Цель этапа (6 мин):</strong> показать прямой порядок слов в вопросе и отработать краткие ответы, которые часто проверяют в школьных контрольных.</p>
        <ul>
          <li>Напомните ученику: в русском языке вопрос строится только интонацией (<em>«Ты любишь молоко?»</em>), а в английском обязательно нужен «сторож» <strong>Do</strong> или <strong>Does</strong> впереди!</li>
          <li>Отработайте устно пару вопросов к ученику: <em>«Do you like ice cream?», «Does your mum cook well?»</em> — пусть ответит полным кратким ответом (<em>Yes, I do / Yes, she does</em>).</li>
        </ul>
      `,
      questionDemos: [
        {
          id: "q1",
          aff: "You like pizza.",
          question: "Do you like pizza?",
          yes: "Yes, I do.",
          no: "No, I don't.",
          note: "В вопросе спросили про «тебя» (you), в ответе говорим про «себя» (I)!"
        },
        {
          id: "q2",
          aff: "He plays football.",
          question: "Does he play football?",
          yes: "Yes, he does.",
          no: "No, he doesn't.",
          note: "Does вышел вперёд и забрал -s у plays → play."
        },
        {
          id: "q3",
          aff: "She has a pet.",
          question: "Does she have a pet?",
          yes: "Yes, she does.",
          no: "No, she doesn't.",
          note: "В вопросе с Does вместо has снова пишем have!"
        },
        {
          id: "q4",
          aff: "They live in Moscow.",
          question: "Where do they live?",
          yes: "They live in Moscow.",
          no: "(Это специальный вопрос)",
          note: "Вопросительные слова (Where, When, What) встают в самое начало, ПЕРЕД do/does."
        }
      ]
    },

    {
      id: "practice-q",
      num: 7,
      type: "practice",
      typeLabel: "Практика №3 • 8 мин",
      title: "Строим вопросы, предложения и краткие ответы",
      subtitle: "Порядок слов (магнитики) и подбор краткого ответа",
      durationMin: 8,
      teacherHint: `
        <p><strong>Цель этапа (8 мин):</strong> отработать порядок слов (особенно место наречий <code>always / usually</code> и вопросительных слов <code>Where / When</code>) и точный подбор кратких ответов.</p>
        <ul>
          <li>Если ученик ошибается в 7A, напомните правило: <em>1. Вопросительное слово (если есть) → 2. Do/Does → 3. Кто (подлежащее) → 4. Глагол → 5. Всё остальное</em>.</li>
        </ul>
      `,
      ex7a: {
        title: "Упражнение 7A. Конструктор предложений",
        desc: "Кликай на слова-плитки по порядку, чтобы собрать правильное английское предложение. Клик по собранному слову вернёт его обратно.",
        items: [
          {
            id: "b1",
            ru: "Он всегда просыпается в 7 часов.",
            words: ["at 7 o'clock.", "wakes up", "He", "always"],
            answer: "He always wakes up at 7 o'clock.",
            rule: "Слово always стоит ПЕРЕД основным глаголом wakes up."
          },
          {
            id: "b2",
            ru: "Твоя сестра любит мороженое?",
            words: ["like", "Does", "ice cream?", "your sister"],
            answer: "Does your sister like ice cream?",
            rule: "Вопрос: Does + подлежащее (your sister) + глагол без -s (like) + остальное."
          },
          {
            id: "b3",
            ru: "Где ты живёшь?",
            words: ["live?", "do", "Where", "you"],
            answer: "Where do you live?",
            rule: "Сначала вопросительное слово Where, затем помощник do, затем you и глагол."
          },
          {
            id: "b4",
            ru: "Моя собака не ест бананы.",
            words: ["eat", "My dog", "bananas.", "doesn't"],
            answer: "My dog doesn't eat bananas.",
            rule: "My dog = it → doesn't eat."
          },
          {
            id: "b5",
            ru: "Во сколько (когда) они ходят в школу?",
            words: ["go", "do", "When", "to school?", "they"],
            answer: "When do they go to school?",
            rule: "When + do + they + go to school?"
          },
          {
            id: "b6",
            ru: "Мы обычно смотрим ТВ вечером.",
            words: ["watch TV", "usually", "in the evening.", "We"],
            answer: "We usually watch TV in the evening.",
            rule: "Usually стоит перед глаголом watch TV, а время (in the evening) — в конце."
          }
        ]
      },
      ex7b: {
        title: "Упражнение 7B. Подбери краткий ответ",
        desc: "Внимательно посмотри на первое слово вопроса (Do или Does) и на то, о ком спрашивают!",
        items: [
          {
            id: "sa1",
            question: "Do you play computer games?",
            options: ["Yes, I do.", "Yes, you do.", "Yes, I does."],
            answer: "Yes, I do.",
            rule: "Спрашивают тебя (you) — отвечаешь про себя (I) и тем же помощником (do)."
          },
          {
            id: "sa2",
            question: "Does your dad drive a car?",
            options: ["Yes, he do.", "Yes, he does.", "Yes, she does."],
            answer: "Yes, he does.",
            rule: "Your dad = he, в вопросе Does → Yes, he does."
          },
          {
            id: "sa3",
            question: "Do cats like swimming?",
            options: ["No, it doesn't.", "No, they don't.", "No, they doesn't."],
            answer: "No, they don't.",
            rule: "Cats (кошки — множественное число) = they → No, they don't."
          },
          {
            id: "sa4",
            question: "Does Ann live in Moscow?",
            options: ["No, she doesn't.", "No, she don't.", "No, Ann doesn't live."],
            answer: "No, she doesn't.",
            rule: "В кратком ответе имя заменяем на местоимение she и не повторяем основной глагол."
          },
          {
            id: "sa5",
            question: "Do Tom and Ben go to your school?",
            options: ["Yes, he does.", "Yes, we do.", "Yes, they do."],
            answer: "Yes, they do.",
            rule: "Tom and Ben = they (они) → Yes, they do."
          },
          {
            id: "sa6",
            question: "Does it often rain in autumn?",
            options: ["Yes, it does.", "Yes, it do.", "Yes, there is."],
            answer: "Yes, it does.",
            rule: "В вопросе Does it...? → в ответе Yes, it does."
          }
        ]
      }
    },

    {
      id: "reading-errors",
      num: 8,
      type: "complex",
      typeLabel: "Практика №4 • 6 мин",
      title: "Детектив ошибок и рассказ о Максе",
      subtitle: "Исправляем ошибки робота и читаем текст в Present Simple",
      durationMin: 6,
      teacherHint: `
        <p><strong>Цель этапа (6 мин):</strong> развитие языковой зоркости (самоконтроль ошибок) и применение Present Simple в связном тексте.</p>
        <ul>
          <li>В 8A ученик становится «учителем»: сначала нужно нажать на <strong>ошибочное слово</strong> в предложении, а затем выбрать правильную замену.</li>
          <li>В 8B можно включить озвучку текста (🔊 Прослушать текст) или попросить ученика прочитать текст вслух после заполнения пропусков.</li>
        </ul>
      `,
      errorHunt: {
        title: "Упражнение 8A. Побудь учителем! Найди и исправь ошибку",
        desc: "Робот-ученик написал 6 предложений, и в каждом спряталась ошибка. Шаг 1: нажми на слово с ошибкой. Шаг 2: выбери правильный вариант.",
        items: [
          {
            id: "e1",
            tokens: ["He", "don't", "like", "hot", "milk."],
            errIndex: 1,
            fixOptions: ["doesn't", "isn't", "no"],
            fixAnswer: "doesn't",
            rule: "С местоимением he используется doesn't, а не don't!"
          },
          {
            id: "e2",
            tokens: ["Does", "she", "goes", "to", "school?"],
            errIndex: 2,
            fixOptions: ["go", "going", "to go"],
            fixAnswer: "go",
            rule: "Помощник Does уже забрал окончание -es! Глагол должен быть в начальной форме: go."
          },
          {
            id: "e3",
            tokens: ["My", "cat", "have", "a", "long", "tail."],
            errIndex: 2,
            fixOptions: ["has", "haves", "is"],
            fixAnswer: "has",
            rule: "My cat = it (одна кошка), поэтому для глагола have нужна особая форма has."
          },
          {
            id: "e4",
            tokens: ["I", "plays", "tennis", "every", "Saturday."],
            errIndex: 1,
            fixOptions: ["play", "playing", "does play"],
            fixAnswer: "play",
            rule: "С местоимением I окончание -s не добавляется: I play."
          },
          {
            id: "e5",
            tokens: ["She", "doesn't", "likes", "sour", "apples."],
            errIndex: 2,
            fixOptions: ["like", "liking", "to like"],
            fixAnswer: "like",
            rule: "После doesn't у глагола никогда не бывает окончания -s!"
          },
          {
            id: "e6",
            tokens: ["Do", "your", "brother", "swim", "well?"],
            errIndex: 0,
            fixOptions: ["Does", "Is", "Are"],
            fixAnswer: "Does",
            rule: "Your brother = he (он один), поэтому вопрос начинается с Does!"
          }
        ]
      },
      story: {
        title: "Упражнение 8B. Рассказ «Max's Busy Day»",
        desc: "Выбери правильные формы глаголов в рассказе о школьнике Максе, а потом ответь на 3 вопроса по тексту.",
        // segments: string or { blankId, options, answer, rule }
        segments: [
          "Max is ten years old. He ",
          { id: "st1", options: ["live", "lives"], answer: "lives", rule: "He → lives" },
          " in Kazan. Every morning Max ",
          { id: "st2", options: ["wake up", "wakes up"], answer: "wakes up", rule: "Max (he) → wakes up" },
          " at seven o'clock. He ",
          { id: "st3", options: ["have", "has"], answer: "has", rule: "He → has" },
          " breakfast with his sister Kate. They ",
          { id: "st4", options: ["go", "goes"], answer: "go", rule: "They → go (без -es)" },
          " to school at eight o'clock. Max likes sport, but he ",
          { id: "st5", options: ["don't play", "doesn't play"], answer: "doesn't play", rule: "He → doesn't play" },
          " tennis. In the evening Max usually ",
          { id: "st6", options: ["watch", "watches"], answer: "watches", rule: "Max (he) + watch → watches" },
          " cartoons and reads a book."
        ],
        fullTextForSpeech: "Max is ten years old. He lives in Kazan. Every morning Max wakes up at seven o'clock. He has breakfast with his sister Kate. They go to school at eight o'clock. Max likes sport, but he doesn't play tennis. In the evening Max usually watches cartoons and reads a book.",
        comprehension: [
          {
            id: "qst1",
            q: "Does Max live in Moscow?",
            options: ["Yes, he does.", "No, he doesn't."],
            answer: "No, he doesn't.",
            rule: "В тексте сказано: He lives in Kazan."
          },
          {
            id: "qst2",
            q: "Do Max and Kate go to school at 8 o'clock?",
            options: ["Yes, they do.", "No, they don't."],
            answer: "Yes, they do.",
            rule: "They go to school at eight o'clock."
          },
          {
            id: "qst3",
            q: "Does Max play tennis?",
            options: ["Yes, he does.", "No, he doesn't."],
            answer: "No, he doesn't.",
            rule: "...he doesn't play tennis."
          }
        ]
      }
    },

    {
      id: "final-test",
      num: 9,
      type: "test",
      typeLabel: "Итоговый тест • 5 мин",
      title: "Контрольная работа и Диплом",
      subtitle: "10 заданий формата контрольной 4 класса + оценка и сертификат",
      durationMin: 5,
      teacherHint: `
        <p><strong>Цель этапа (5 мин):</strong> проверить усвоение всей темы и дать ученику ощущение успеха!</p>
        <ul>
          <li>Попросите ученика выполнять тест самостоятельно (без подсказок), а затем вместе разберите те пункты, где возникли ошибки.</li>
          <li>В конце введите имя ученика в диплом — его можно распечатать (Ctrl+P) или сохранить на память.</li>
        </ul>
      `,
      questions: [
        {
          id: "ft1",
          q: "1. Выбери верное предложение:",
          options: [
            "My sister work in a hospital.",
            "My sister works in a hospital.",
            "My sister working in a hospital."
          ],
          answer: "My sister works in a hospital.",
          rule: "My sister = she (3-е лицо ед. ч.), добавляем -s к глаголу."
        },
        {
          id: "ft2",
          q: "2. Как правильно написать глагол «study» после «He»?",
          options: ["studys", "studyes", "studies"],
          answer: "studies",
          rule: "Согласная d + y → y меняется на -ies: studies."
        },
        {
          id: "ft3",
          q: "3. Заполни пропуск: «Our dog ___ like fish.»",
          options: ["don't", "doesn't", "isn't"],
          answer: "doesn't",
          rule: "Our dog = it, глагол действия like → отрицание с doesn't."
        },
        {
          id: "ft4",
          q: "4. Заполни пропуск: «___ your friends play basketball?»",
          options: ["Do", "Does", "Are"],
          answer: "Do",
          rule: "Your friends = they (друзья — мн. ч.), поэтому вопрос начинается с Do."
        },
        {
          id: "ft5",
          q: "5. Выбери правильный краткий ответ: «Does Tim help his mum?» — «___»",
          options: ["Yes, he do.", "Yes, Tim does.", "Yes, he does."],
          answer: "Yes, he does.",
          rule: "В кратком ответе имя Tim заменяем на he, вспомогательный глагол — does."
        },
        {
          id: "ft6",
          q: "6. Какое слово является «спутником» Present Simple?",
          options: ["yesterday", "usually", "now"],
          answer: "usually",
          rule: "Usually (обычно) указывает на регулярное действие — это Present Simple."
        },
        {
          id: "ft7",
          q: "7. Выбери верный вариант: «She doesn't ___ a bicycle.»",
          options: ["has", "have", "haves"],
          answer: "have",
          rule: "После doesn't всегда используется начальная форма глагола — have."
        },
        {
          id: "ft8",
          q: "8. Где правильно стоит слово «always»?",
          options: [
            "I do always my homework.",
            "I always do my homework.",
            "Always I do my homework."
          ],
          answer: "I always do my homework.",
          rule: "Слова always / usually / often / sometimes / never ставятся ПЕРЕД основным глаголом."
        },
        {
          id: "ft9",
          q: "9. Выбери правильный вопрос:",
          options: [
            "Where does your uncle lives?",
            "Where do your uncle live?",
            "Where does your uncle live?"
          ],
          answer: "Where does your uncle live?",
          rule: "Your uncle = he → does; при наличии does у глагола live нет окончания -s."
        },
        {
          id: "ft10",
          q: "10. В каком глаголе при добавлении окончания пишется «-es»?",
          options: ["play", "wash", "read"],
          answer: "wash",
          rule: "После шипящего -sh пишем -es: wash → washes."
        }
      ]
    }
  ]
};
