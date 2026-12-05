// Собирает чистый эталонный список первых 1500 частотных лемм American English (15 диапазонов x 100 слов)
// Источник: 85% OpenSubtitles US (живая речь) + 15% Google 10k USA (образование)
const fs = require("fs");
const path = require("path");

// Фильтр шумов, обрывков, междометий, мата, сленга, имён собственных и явных словоформ-дублей
const BLOCK = new Set([
  // обрывки и междометия
  "ll","ve","re","don","didn","doesn","wasn","weren","isn","aren","won","wouldn","couldn","shouldn","haven","hasn","hadn","ain","gonna","wanna","gotta","kinda","sorta","ya","em","uh","um","hm","hmm","ah","oh","hey","hi","yeah","yep","yup","nope","ok","okay","ha","haha","huh","wow","whoa","ouch","oops","shh","yo","aw","yay","nah","mm","mhm","ugh","whew","psst",
  // ненормативная / грубая лексика (школьный/образовательный сайт)
  "fuck","fucking","fucked","fucker","shit","shitty","bullshit","bitch","bitches","bastard","ass","asshole","damn","damned","crap","dick","cock","pussy","whore","slut","piss","pissed","hell","goddamn","cunt","suck","sucks","sexy","sex","porn","nude","naked","boobs","tits","drug","drugs","cocaine","heroin","weed","marijuana","rape","raped","murder","murdered","murderer","kill","killed","killer","killing","suicide","nazi","terrorist","bomb","gun","guns","shoot","shooting","shot","blood","bloody","corpse","slut","prostitute",
  // имена собственные, аббревиатуры и топонимы
  "john","jack","james","david","michael","paul","mark","peter","pete","robert","george","richard","tom","sam","ben","alex","charlie","frank","joe","bob","jim","bill","mike","chris","nick","harry","henry","edward","thomas","charles","william","simon","jason","kevin","steve","brian","scott","ryan","eric","dan","tony","matt","adam","alan","jeff","gary","greg","ray","roy","carl","rick","phil","jake","luke","max","leo","owen","noah","liam","ethan","sean","kyle","brad","chad","troy","craig","derek","keith","larry","terry","jerry","barry","billy","bobby","jimmy","tommy","johnny","danny","timmy","eddie","sally","molly","holly","kelly","jenny","penny","betty","nancy","karen","carol","diane","donna","linda","julia","julie","maria","marie","clara","hannah","megan","lauren","nicole","ashley","amanda","angela","brenda","cheryl","debra","janet","kathy","pamela","sharon","sandra","martha","gloria","evelyn","abigail","olivia","sophia","chloe","mary","sarah","anna","kate","jane","lisa","emma","emily","rachel","claire","helen","susan","laura","jessica","amy","lucy","sophie","grace","alice","rose","jesus","christ","god","lord","christmas","easter","fbi","cia","nyc","nypd","sexual","virgin","america","american","england","british","london","paris","york","california","texas","chicago","boston","washington","france","french","germany","german","spain","spanish","italy","italian","russia","russian","china","chinese","japan","japanese","india","indian","mexico","mexican","europe","european","africa","african","asia","asian","monday","tuesday","wednesday","thursday","friday","saturday","sunday","january","february","march","april","may","june","july","august","september","october","november","december",
  // местоименные/глагольные словоформы, дублирующие базовые леммы
  "is","am","are","was","were","been","being","has","had","having","does","did","doing","done","goes","went","gone","going","gets","got","gotten","getting","makes","made","making","takes","took","taken","taking","comes","came","coming","sees","saw","seen","seeing","knows","knew","known","knowing","thinks","thought","thinking","gives","gave","given","giving","finds","found","finding","tells","told","telling","says","said","saying","feels","felt","feeling","leaves","left","leaving","keeps","kept","keeping","brings","brought","bringing","begins","began","begun","beginning","writes","wrote","written","writing","runs","ran","running","sits","sat","sitting","stands","stood","standing","hears","heard","hearing","lets","letting","means","meant","meaning","meets","met","meeting","pays","paid","paying","sends","sent","sending","builds","built","building","falls","fell","fallen","falling","cuts","cutting","reaches","reached","reads","reading","speaks","spoke","spoken","speaking","breaks","broke","broken","breaking","spends","spent","spending","grows","grew","grown","growing","loses","lost","losing","buys","bought","buying","wears","wore","worn","wearing","chooses","chose","chosen","choosing","drives","drove","driven","driving","eats","ate","eaten","eating","sleeps","slept","sleeping","drinks","drank","drunk","drinking","flies","flew","flown","flying","catches","caught","catching","teaches","taught","teaching","holds","held","holding","wins","won","winning","draws","drew","drawn","drawing","throws","threw","thrown","throwing","sings","sang","sung","singing","swims","swam","swum","swimming","rides","rode","ridden","riding","wakes","woke","woken","waking","forgets","forgot","forgotten","forgetting","forgives","forgave","forgiven","steals","stole","stolen","hides","hid","hidden","shakes","shook","shaken","rises","rose","risen","shines","shone","beats","beaten","bites","bit","bitten","blows","blew","blown","burns","burnt","digs","dug","feeds","fed","fights","fought","freezes","froze","frozen","hangs","hung","hurts","kneels","knelt","leads","led","lends","lent","lights","lit","proves","proven","rings","rang","rung","sells","sold","sets","setting","shoots","shuts","sinks","sank","sunk","slides","slid","smells","sticks","stuck","strikes","struck","swears","swore","sworn","sweeps","swept","tears","tore","torn","understands","understood",
  // формы местоимений и служебных дублей
  "me","him","her","us","them","my","your","his","its","our","their","mine","yours","hers","ours","theirs","myself","yourself","himself","herself","itself","ourselves","themselves","these","those","an","mr","mrs","ms","dr","st","sir","ma","tv","cd","pc","id","ok","vs","etc","km","cm","mm","kg","pm","am","la","ny","uk","usa","us","eu"
]);

// Слова, которые нельзя отсеивать суффиксным правилом (это самостоятельные базовые леммы!)
const KEEP_SELF = new Set([
  "as","us","is","was","yes","this","his","gas","bus","plus","thus","less","mess","boss","loss","miss","kiss","pass","mass","class","glass","grass","dress","press","stress","guess","chess","cross","across","always","perhaps","news","series","species","jeans","glasses","pants","clothes","thanks","stairs","scissors","physics","tennis","business","witness","fitness","illness","darkness","kindness","happiness","sadness","weakness","madness","awareness","business",
  "bed","red","led","fed","wed","shed","sled","seed","need","feed","speed","bleed","breed","weed","deed","reed","indeed","agreed","hundred","tired","bored","excited","scared","worried","married","crowded","naked","wicked","sacred","beloved","united","limited","related","interested","surprised","confused","amazed","embarrassed","disappointed","exhausted","relaxed","pleased","satisfied","experienced","advanced","balanced","detailed","educated","organized","talented","complicated","connected","dedicated","expected","fixed","mixed","used","closed","open",
  "king","ring","sing","wing","thing","bring","spring","string","swing","cling","fling","sting","wrung","evening","morning","building","ceiling","feeling","meaning","meeting","wedding","painting","drawing","writing","reading","cooking","shopping","swimming","running","walking","working","living","training","learning","teaching","parking","smoking","camping","fishing","hiking","skiing","sailing","cycling","jogging","dancing","singing","acting","gaming","clothing","lighting","heating","plumbing","banking","marketing","engineering","accounting","beginning","ending","opening","closing","warning","blessing","greeting","hearing","setting","timing","rating","funding","housing","parking","ceiling","darling","pudding","sibling","ceiling","lightning","amazing","boring","exciting","interesting","surprising","confusing","annoying","charming","darling","during","willing","missing","outstanding","following","remaining","leading","growing","rising","falling","running","standing","sitting","lying","sleeping","smiling","crying","laughing","shining","burning","freezing","boiling","melting"
]);

function isInflectedDuplicate(w, seen) {
  if (KEEP_SELF.has(w)) return false;
  // Множественное число / 3-е лицо -s/-es/-ies
  if (w.endsWith("ies") && w.length > 4 && seen.has(w.slice(0, -3) + "y")) return true;
  if (w.endsWith("es") && w.length > 3 && (seen.has(w.slice(0, -2)) || seen.has(w.slice(0, -1)))) return true;
  if (w.endsWith("s") && !w.endsWith("ss") && w.length > 3 && seen.has(w.slice(0, -1))) return true;
  // Прошедшее -ed / -ied
  if (w.endsWith("ied") && w.length > 4 && seen.has(w.slice(0, -3) + "y")) return true;
  if (w.endsWith("ed") && w.length > 4) {
    const b1 = w.slice(0, -2), b2 = w.slice(0, -1);
    if (seen.has(b1) || seen.has(b2)) return true;
    if (b1.length > 2 && b1[b1.length - 1] === b1[b1.length - 2] && seen.has(b1.slice(0, -1))) return true;
  }
  // -ing
  if (w.endsWith("ing") && w.length > 5) {
    const b1 = w.slice(0, -3), b2 = b1 + "e";
    if (seen.has(b1) || seen.has(b2)) return true;
    if (b1.length > 2 && b1[b1.length - 1] === b1[b1.length - 2] && seen.has(b1.slice(0, -1))) return true;
  }
  // -er / -est сравнительные степени (если есть базовое прилагательное)
  if (w.endsWith("est") && w.length > 5 && (seen.has(w.slice(0, -3)) || seen.has(w.slice(0, -2)))) return true;
  return false;
}

(async () => {
  const [subTxt, gooTxt] = await Promise.all([
    fetch("https://raw.githubusercontent.com/hermitdave/FrequencyWords/master/content/2018/en/en_50k.txt").then((r) => r.text()),
    fetch("https://raw.githubusercontent.com/first20hours/google-10000-english/master/google-10000-english-usa.txt").then((r) => r.text())
  ]);

  const subRank = new Map();
  let sr = 0;
  for (const line of subTxt.split("\n")) {
    const w = line.trim().split(/\s+/)[0]?.toLowerCase();
    if (!w || !/^[a-z]+$/.test(w) || (w.length === 1 && w !== "i" && w !== "a")) continue;
    if (!subRank.has(w)) subRank.set(w, ++sr);
  }

  const gooRank = new Map();
  let gr = 0;
  for (const line of gooTxt.split("\n")) {
    const w = line.trim().toLowerCase();
    if (!w || !/^[a-z]+$/.test(w)) continue;
    if (!gooRank.has(w)) gooRank.set(w, ++gr);
  }

  // Кандидаты из пересечения + топа OpenSubtitles
  const candidates = [];
  for (const [w, rSub] of subRank.entries()) {
    if (rSub > 9000) break;
    if (BLOCK.has(w)) continue;
    const rGoo = gooRank.get(w);
    if (!rGoo && rSub > 4000) continue; // фильтр редкого мусора из субтитров
    const score = rSub * 0.85 + Math.min(rGoo || rSub * 1.8, rSub * 2.2) * 0.15;
    candidates.push({ w, score, rSub, rGoo: rGoo || 0 });
  }
  candidates.sort((a, b) => a.score - b.score);

  const seen = new Set();
  const master = [];
  for (const c of candidates) {
    if (isInflectedDuplicate(c.w, seen)) continue;
    seen.add(c.w);
    master.push(c.w);
    if (master.length >= 1500) break;
  }

  const ranges = [];
  for (let i = 0; i < 15; i++) {
    ranges.push({
      range: i + 1,
      from: i * 100 + 1,
      to: (i + 1) * 100,
      words: master.slice(i * 100, (i + 1) * 100)
    });
  }

  fs.writeFileSync(path.join(__dirname, "master-1500.json"), JSON.stringify(ranges, null, 2), "utf8");
  console.log("Master list built:", master.length, "words across", ranges.length, "ranges");
  console.log("Range 1 sample (1-25):", ranges[0].words.slice(0, 25).join(", "));
  console.log("Range 15 sample (1476-1500):", ranges[14].words.slice(75, 100).join(", "));
})();
