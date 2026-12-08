// Гибридный визуализатор карточек словаря:
// 1) Проверенные фото (window.VOCAB_PHOTOS) для конкретных предметов, животных, еды и природы
// 2) Наглядные векторные SVG-сцены ПРОЦЕССА/ДЕЙСТВИЯ для всех глаголов и абстрактных слов (правило: глагол = всегда процесс!)
(function () {
  // Классификатор слов по смысловым визуальным сценам
  const SCENES = {
    // --- Получение / передача (Get, Receive, Take, Accept, Grab, Catch, Earn, Win) ---
    receive: {
      words: ["get","receive","take","accept","grab","catch","earn","win","gain","collect","pick","borrow","buy","purchase","order","shop","pay","own","have","hold","keep","save","store","pack"],
      bg: ["#0f766e", "#14b8a6"],
      caption: "получение → к себе",
      svg: () => `
        <rect x="44" y="96" width="84" height="22" rx="11" fill="#fde68a" opacity="0.9"/>
        <path d="M128 107 L218 107" stroke="#ffffff" stroke-width="5" stroke-dasharray="10 8" stroke-linecap="round"/>
        <polygon points="222,107 204,95 204,119" fill="#ffffff"/>
        <g transform="translate(148,54)">
          <rect x="0" y="0" width="54" height="44" rx="8" fill="#f59e0b" stroke="#fff" stroke-width="3"/>
          <line x1="27" y1="0" x2="27" y2="44" stroke="#fef08a" stroke-width="5"/>
          <line x1="0" y1="22" x2="54" y2="22" stroke="#fef08a" stroke-width="5"/>
        </g>
        <g transform="translate(242,68)">
          <circle cx="34" cy="24" r="20" fill="#fff"/>
          <path d="M4 86 C4 58 64 58 64 86" fill="#fff" opacity="0.92"/>
          <path d="M10 66 L-18 52" stroke="#fde68a" stroke-width="11" stroke-linecap="round"/>
        </g>`
    },
    // --- Отдача / отправка (Give, Send, Offer, Share, Pass, Deliver, Donate, Lend, Throw) ---
    give: {
      words: ["give","send","offer","share","pass","deliver","lend","throw","drop","put","place","set","serve","feed","provide","supply","bring","carry","sell","spend","cost","present","reward","treat"],
      bg: ["#6d28d9", "#a855f7"],
      caption: "передача → другому",
      svg: () => `
        <g transform="translate(62,68)">
          <circle cx="34" cy="24" r="20" fill="#fff"/>
          <path d="M4 86 C4 58 64 58 64 86" fill="#fff" opacity="0.92"/>
          <path d="M58 66 L88 52" stroke="#fde68a" stroke-width="11" stroke-linecap="round"/>
        </g>
        <path d="M156 107 L246 107" stroke="#fde047" stroke-width="5" stroke-dasharray="10 8" stroke-linecap="round"/>
        <polygon points="252,107 234,95 234,119" fill="#fde047"/>
        <g transform="translate(174,50)">
          <rect x="0" y="0" width="50" height="42" rx="8" fill="#ec4899" stroke="#fff" stroke-width="3"/>
          <path d="M14 0 Q25 -16 36 0" fill="none" stroke="#fde047" stroke-width="4"/>
          <line x1="25" y1="0" x2="25" y2="42" stroke="#fde047" stroke-width="4"/>
        </g>
        <g transform="translate(274,78)">
          <circle cx="24" cy="18" r="16" fill="#e9d5ff"/>
          <path d="M2 72 C2 48 46 48 46 72" fill="#e9d5ff" opacity="0.88"/>
        </g>`
    },
    // --- Движение / путь (Go, Come, Walk, Run, Leave, Arrive, Travel, Move, Follow, Return, Drive, Fly) ---
    motion: {
      words: ["go","come","walk","run","leave","arrive","depart","travel","move","follow","return","drive","fly","ride","jump","climb","step","cross","enter","exit","escape","chase","rush","hurry","visit","reach","approach","lead","guide","turn","spin","roll","slide","swim","jog","race","trip","journey","way","path","road","route","direction","forward","back","away","around","along","through","across","toward"],
      bg: ["#1d4ed8", "#0ea5e9"],
      caption: "движение A → B",
      svg: () => `
        <path d="M44 146 Q128 74 198 120 T352 76" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="14" stroke-linecap="round"/>
        <path d="M44 146 Q128 74 198 120 T344 78" fill="none" stroke="#fde047" stroke-width="5" stroke-dasharray="12 9" stroke-linecap="round"/>
        <circle cx="44" cy="146" r="12" fill="#fff"/>
        <circle cx="350" cy="76" r="14" fill="#fde047" stroke="#fff" stroke-width="3"/>
        <g transform="translate(178,66)">
          <circle cx="16" cy="10" r="10" fill="#fff"/>
          <path d="M16 22 L12 44 L2 60 M12 44 L26 58 M6 30 L28 28" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>
        </g>`
    },
    // --- Работа / действие / создание (Work, Do, Make, Build, Create, Fix, Repair, Write, Draw, Cook, Clean) ---
    action: {
      words: ["work","do","make","build","create","fix","repair","write","draw","paint","cook","bake","clean","wash","cut","open","close","shut","lock","push","pull","lift","press","click","type","use","practice","train","prepare","produce","design","develop","organize","manage","solve","finish","complete","start","begin","continue","stop","pause","try","attempt","perform","act","play","exercise","dig","plant","mix","boil","freeze","burn","heat","dry"],
      bg: ["#c2410c", "#f59e0b"],
      caption: "процесс действия",
      svg: () => `
        <g transform="translate(115,46)">
          <circle cx="52" cy="52" r="34" fill="none" stroke="#fff" stroke-width="10" stroke-dasharray="14 8"/>
          <circle cx="52" cy="52" r="14" fill="#fef08a"/>
        </g>
        <g transform="translate(205,74)">
          <circle cx="34" cy="34" r="24" fill="none" stroke="#fde68a" stroke-width="8" stroke-dasharray="10 7"/>
          <circle cx="34" cy="34" r="9" fill="#fff"/>
        </g>
        <path d="M58 140 L102 104 L126 122 L176 72" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="0.5"/>
        <polygon points="318,74 338,88 318,102" fill="#fff"/>
        <line x1="274" y1="88" x2="322" y2="88" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`
    },
    // --- Речь / общение (Say, Tell, Speak, Talk, Ask, Answer, Explain, Call, Shout, Whisper, Listen, Hear) ---
    speech: {
      words: ["say","tell","speak","talk","ask","answer","reply","explain","call","shout","yell","scream","whisper","listen","hear","discuss","argue","agree","disagree","promise","warn","invite","thank","apologize","excuse","greet","welcome","introduce","mention","describe","report","claim","admit","deny","complain","suggest","recommend","advise","persuade","voice","word","language","speech","question","story","news","message","conversation","chat","sound","noise","silence","quiet","loud"],
      bg: ["#4338ca", "#6366f1"],
      caption: "общение и речь",
      svg: () => `
        <g transform="translate(68,54)">
          <rect x="0" y="0" width="128" height="68" rx="20" fill="#fff"/>
          <polygon points="24,66 16,88 48,66" fill="#fff"/>
          <line x1="22" y1="24" x2="104" y2="24" stroke="#6366f1" stroke-width="6" stroke-linecap="round"/>
          <line x1="22" y1="42" x2="82" y2="42" stroke="#a5b4fc" stroke-width="6" stroke-linecap="round"/>
        </g>
        <g transform="translate(212,78)">
          <rect x="0" y="0" width="118" height="58" rx="18" fill="#fde047"/>
          <polygon points="94,56 106,76 74,56" fill="#fde047"/>
          <circle cx="34" cy="29" r="6" fill="#4338ca"/>
          <circle cx="58" cy="29" r="6" fill="#4338ca"/>
          <circle cx="82" cy="29" r="6" fill="#4338ca"/>
        </g>`
    },
    // --- Мышление / знания / учёба (Think, Know, Understand, Learn, Study, Remember, Forget, Believe, Idea) ---
    mind: {
      words: ["think","know","understand","learn","study","teach","remember","forget","believe","wonder","imagine","dream","guess","suppose","realize","recognize","notice","focus","concentrate","decide","choose","plan","consider","expect","hope","wish","mean","seem","appear","prove","check","test","examine","discover","find","search","seek","look","see","watch","view","observe","read","count","measure","calculate","idea","mind","thought","memory","knowledge","reason","logic","truth","fact","secret","mystery","sense","opinion","advice","lesson","exam","class","homework","skill","talent","wisdom","smart","clever","wise"],
      bg: ["#0369a1", "#38bdf8"],
      caption: "мысль и понимание",
      svg: () => `
        <g transform="translate(154,32)">
          <circle cx="46" cy="48" r="34" fill="#fde047" opacity="0.28"/>
          <path d="M46 18 C28 18 18 32 18 46 C18 58 26 66 32 74 L32 84 L60 84 L60 74 C66 66 74 58 74 46 C74 32 64 18 46 18 Z" fill="#fef08a" stroke="#fff" stroke-width="3"/>
          <rect x="34" y="88" width="24" height="8" rx="4" fill="#fff"/>
          <rect x="38" y="99" width="16" height="6" rx="3" fill="#bae6fd"/>
          <line x1="46" y1="2" x2="46" y2="12" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
          <line x1="12" y1="18" x2="20" y2="24" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
          <line x1="80" y1="18" x2="72" y2="24" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
          <line x1="2" y1="48" x2="12" y2="48" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
          <line x1="90" y1="48" x2="80" y2="48" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
        </g>`
    },
    // --- Эмоции / отношения / чувства (Love, Like, Feel, Enjoy, Happy, Sad, Help, Care, Trust, Friend) ---
    emotion: {
      words: ["love","like","enjoy","feel","care","help","support","protect","trust","respect","admire","miss","hug","kiss","smile","laugh","cry","hate","dislike","fear","worry","stress","angry","mad","sad","happy","glad","excited","proud","calm","peace","safe","kind","sweet","warm","nice","gentle","friendly","polite","honest","brave","loyal","sorry","grateful","thankful","fun","joy","pleasure","pain","hurt","suffer","comfort","cheer","celebrate","marry","date","betray","forgive","heart","soul","mood","feeling","friend","family","partner","couple","team","together","alone"],
      bg: ["#be185d", "#f43f5e"],
      caption: "чувства и отношения",
      svg: () => `
        <path d="M200 144 C200 144 128 104 128 66 C128 44 146 32 166 32 C182 32 194 42 200 54 C206 42 218 32 234 32 C254 32 272 44 272 66 C272 104 200 144 200 144 Z" fill="#fff" opacity="0.95"/>
        <circle cx="110" cy="56" r="7" fill="#fde047"/>
        <circle cx="294" cy="64" r="9" fill="#fde047"/>
        <circle cx="274" cy="126" r="6" fill="#fbcfe8"/>
        <circle cx="122" cy="120" r="5" fill="#fbcfe8"/>`
    },
    // --- Время и частота (Always, Usually, Often, Sometimes, Rarely, Seldom, Never, Time, Now, Early, Late) ---
    time: {
      words: ["always","usually","often","sometimes","rarely","seldom","never","ever","already","yet","still","soon","now","then","today","tomorrow","yesterday","tonight","early","late","fast","slow","quick","sudden","instant","forever","once","twice","again","daily","weekly","monthly","annual","recent","modern","ancient","old","new","young","fresh","past","present","future","time","moment","second","minute","hour","day","morning","noon","afternoon","evening","night","dawn","week","weekend","month","year","season","spring","summer","autumn","fall","winter","age","date","schedule","deadline","wait","last","stay","remain","spend","delay","hurry"],
      bg: ["#0f172a", "#334155"],
      caption: "время и ритм",
      svg: () => `
        <circle cx="200" cy="88" r="56" fill="rgba(255,255,255,0.12)" stroke="#38bdf8" stroke-width="6"/>
        <circle cx="200" cy="88" r="46" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="2" stroke-dasharray="4 8"/>
        <line x1="200" y1="88" x2="200" y2="50" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
        <line x1="200" y1="88" x2="232" y2="96" stroke="#fde047" stroke-width="5" stroke-linecap="round"/>
        <circle cx="200" cy="88" r="6" fill="#38bdf8"/>
        <path d="M116 44 A92 92 0 0 1 284 44" fill="none" stroke="#fde047" stroke-width="3" stroke-dasharray="6 6"/>`
    },
    // --- Рост / изменение / сравнение / размер / числа ---
    scale: {
      words: ["big","large","huge","giant","tall","high","long","wide","deep","heavy","strong","powerful","full","rich","many","much","more","most","extra","double","half","part","whole","all","every","each","some","any","few","little","small","tiny","short","low","thin","light","weak","empty","poor","less","least","zero","one","two","three","four","five","six","seven","eight","nine","ten","hundred","thousand","million","first","second","third","next","final","grow","rise","increase","improve","expand","drop","fall","reduce","lose","shrink","change","become","turn","better","best","worse","worst","good","great","awesome","perfect","fine","well","bad","terrible","awful","hard","difficult","easy","simple","clear","exact","true","false","right","wrong","real","fake","same","different","similar","equal","special","common","normal","usual","strange","weird","rare","popular","famous","important","main","major","minor","basic","general","public","private","free","busy","ready","able","possible","impossible","sure","certain","likely","probably","maybe","perhaps","almost","nearly","quite","very","really","too","enough","just","only","even","also","still","however","although","though","unless","until","while","since","because","therefore","if","when","where","why","how","what","who","which","that","this","here","there"],
      bg: ["#1e3a8a", "#6366f1"],
      caption: "сравнение и масштаб",
      svg: () => `
        <rect x="92" y="108" width="38" height="42" rx="8" fill="#93c5fd"/>
        <rect x="148" y="82" width="38" height="68" rx="8" fill="#60a5fa"/>
        <rect x="204" y="56" width="38" height="94" rx="8" fill="#38bdf8"/>
        <rect x="260" y="34" width="38" height="116" rx="8" fill="#fde047"/>
        <path d="M96 92 L166 64 L222 40 L278 20" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
        <polygon points="284,18 266,18 276,32" fill="#fff"/>`
    }
  };

  // Быстрый индекс слово -> сцена
  const WORD_TO_SCENE = {};
  for (const [k, sc] of Object.entries(SCENES)) {
    sc.words.forEach((w) => { WORD_TO_SCENE[w] = k; });
  }

  // Палитра по умолчанию по части речи, если слово не попало в спец-словарь
  function fallbackScene(pos) {
    const p = (pos || "").toLowerCase();
    if (p.includes("verb")) return SCENES.action;
    if (p.includes("adverb")) return SCENES.time;
    if (p.includes("adj")) return SCENES.scale;
    if (p.includes("pronoun") || p.includes("conj") || p.includes("prep") || p.includes("art")) return SCENES.scale;
    return SCENES.mind;
  }

  function renderHeroHtml(w) {
    const id = w.id || w.w.toLowerCase();
    const pos = (w.pos || "").toLowerCase();
    const isVerb = pos.includes("verb");

    // Приоритет 1: Локальная проверенная картинка сцены (из поля карточки r[8] / vocab/img/<id>.webp) — для ЛЮБОЙ части речи!
    // Приоритет 2: Внешнее проверенное фото VOCAB_PHOTOS для конкретных существительных.
    // Приоритет 3: Векторная SVG-сцена процесса (fallback).
    const localImg = w.img || (window.VOCAB_LOCAL_IMAGES && window.VOCAB_LOCAL_IMAGES[id]);
    const photoUrl = localImg || (!isVerb && window.VOCAB_PHOTOS && window.VOCAB_PHOTOS[id]);
    const sceneKey = WORD_TO_SCENE[id];
    const sc = (sceneKey && SCENES[sceneKey]) || fallbackScene(pos);

    const svgBanner = `<div class="vc-svg-scene" style="background:linear-gradient(135deg,${sc.bg[0]},${sc.bg[1]})">
      <svg viewBox="0 0 400 180" class="vc-scene-svg" aria-hidden="true">${sc.svg()}</svg>
      <span class="vc-scene-tag">${sc.caption}</span>
    </div>`;

    if (photoUrl) {
      return `<div class="vc-hero-img-wrap" data-fallback="1">
        <img class="vc-hero-img" src="${photoUrl}" alt="${w.w}" loading="eager" referrerpolicy="no-referrer" />
        <template class="vc-svg-fallback-tpl">${svgBanner}</template>
      </div>`;
    }
    return `<div class="vc-hero-img-wrap">${svgBanner}</div>`;
  }

  window.VocabVisuals = { renderHeroHtml };
})();
