// Подбирает проверенные чистые фото (Wikimedia) ТОЛЬКО для конкретных предметных существительных из 1500 слов.
// Глаголы и абстракции намеренно исключены — для них работают наглядные SVG-сцены процесса (vocab-visuals.js).
const fs = require("fs");
const path = require("path");
const vm = require("vm");

// Чёткий список конкретных визуальных существительных (предметы, животные, еда, природа, транспорт, места, одежда, музыка, спорт)
const CONCRETE_NOUNS = new Set([
  "house","home","car","book","water","school","room","door","window","table","chair","bed","phone","computer","screen","camera","clock","watch","key","bag","box","bottle","cup","glass","plate","knife","fork","spoon","paper","pen","pencil","letter","card","map","picture","photo","mirror","lamp","lantern","candle","fire","light","sun","moon","star","sky","cloud","rain","snow","ice","wind","storm","tree","flower","grass","leaf","forest","wood","mountain","hill","river","lake","sea","ocean","beach","island","sand","rock","stone","pebble","earth","world","planet","space","city","town","village","street","road","bridge","park","garden","farm","field","meadow","orchard","canyon","glacier","harbor","port","airport","station","hotel","restaurant","cafe","bar","shop","store","market","bank","hospital","church","castle","palace","museum","library","theater","cinema","office","factory","building","tower","wall","floor","roof","kitchen","bathroom","bedroom","garage","yard","pool",
  "dog","cat","bird","fish","horse","cow","pig","sheep","chicken","duck","bear","lion","tiger","wolf","fox","rabbit","mouse","snake","frog","bee","butterfly","spider","monkey","elephant","whale","shark","eagle","owl","dragon","animal","pet",
  "food","bread","butter","cheese","milk","egg","meat","beef","pork","steak","soup","salad","rice","pasta","pizza","burger","sandwich","cake","pie","cookie","chocolate","candy","sugar","salt","honey","fruit","apple","banana","orange","lemon","berry","strawberry","grape","tomato","potato","onion","carrot","coffee","tea","juice","wine","beer","breakfast","lunch","dinner","meal","restaurant",
  "train","bus","truck","ship","boat","plane","airplane","helicopter","bicycle","bike","motorcycle","taxi","subway","rocket","wheel","engine","anchor","compass",
  "shirt","coat","jacket","dress","suit","pants","jeans","skirt","hat","cap","shoe","boot","sock","glove","scarf","ring","crown","glasses","umbrella","wallet","coin","money","cash","gold","silver","diamond","crystal",
  "guitar","piano","drum","violin","song","music","concert","band","radio","movie","film","game","ball","football","soccer","basketball","tennis","baseball","golf","chess","card","gift","present","toy","doll","flag","tent","backpack","suitcase","ticket","passport","newspaper","magazine","notebook","desk","sofa","couch","carpet","curtain","pillow","blanket","towel","soap","brush","tooth","hammer","wrench","rope","chain","sword","shield","crown","trophy","medal","ribbon","balloon","firework","pumpkin","ghost"
]);

// Точные названия страниц Wikipedia (чтобы не попадать на дизамбигуации/анатомию/схемы)
const WIKI_ALIAS = {
  car: "Automobile", phone: "Smartphone", watch: "Wristwatch", key: "Key_(lock)",
  glass: "Drinking_glass", pen: "Ballpoint_pen", card: "Greeting_card", light: "Light_bulb",
  wind: "Wind_turbine", wood: "Firewood", earth: "Earth", space: "Outer_space",
  bar: "Bar_(establishment)", bank: "Bank", theater: "Theater_(structure)", cinema: "Movie_theater",
  pool: "Swimming_pool", chicken: "Chicken", bear: "Brown_bear", duck: "Mallard",
  orange: "Orange_(fruit)", plane: "Airplane", bike: "Bicycle", coat: "Coat_(clothing)",
  suit: "Suit", ring: "Ring_(jewellery)", cap: "Baseball_cap", boot: "Boot",
  band: "Musical_ensemble", film: "Film", ball: "Beach_ball", football: "Association_football",
  present: "Gift", brush: "Hairbrush", hammer: "Hammer", rope: "Rope",
  sword: "Sword", shield: "Shield", trophy: "Trophy", medal: "Medal",
  pumpkin: "Pumpkin", mouse: "House_mouse", bat: "Bat", turkey: "Wild_turkey",
  plant: "Houseplant", rock: "Rock_(geology)", stone: "Pebble", star: "Star",
  moon: "Full_moon", sun: "Sun", flower: "Flower", tree: "Oak",
  fish: "Goldfish", bird: "European_robin", cat: "Cat", dog: "Golden_Retriever"
};

const vocabDir = path.join(__dirname, "..", "vocab");
const files = fs.readdirSync(vocabDir).filter((f) => /^r\d\d\.js$/.test(f)).sort();
const foundNouns = [];

for (const file of files) {
  const num = parseInt(file.slice(1, 3), 10);
  const ctx = { window: { VOCAB_CHUNKS: {} } };
  vm.runInNewContext(fs.readFileSync(path.join(vocabDir, file), "utf8"), ctx);
  for (const r of ctx.window.VOCAB_CHUNKS[num] || []) {
    const id = r[1].toLowerCase();
    const pos = (r[3] || "").toLowerCase();
    if (pos.includes("noun") && CONCRETE_NOUNS.has(id)) foundNouns.push(id);
  }
}

const uniqueNouns = [...new Set(foundNouns)];
console.log("Concrete nouns to fetch photos for:", uniqueNouns.length);

(async () => {
  const photos = {};
  for (let i = 0; i < uniqueNouns.length; i += 40) {
    const batch = uniqueNouns.slice(i, i + 40);
    const titles = batch.map((id) => WIKI_ALIAS[id] || (id[0].toUpperCase() + id.slice(1)));
    const url = "https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&pithumbsize=720&redirects=1&format=json&titles=" + encodeURIComponent(titles.join("|"));
    try {
      const r = await fetch(url, { headers: { "User-Agent": "EngByLetoStasVocab/3.0 (educational)" } });
      if (!r.ok) continue;
      const j = await r.json();
      const norm = {}, redir = {};
      (j.query.normalized || []).forEach((x) => (norm[x.from] = x.to));
      (j.query.redirects || []).forEach((x) => (redir[x.from] = x.to));
      const byTitle = {};
      Object.values(j.query.pages || {}).forEach((p) => {
        const src = p.thumbnail?.source;
        if (!src) return;
        if (/\.svg\.png$|diagram|anatomy|map|flag_of|logo|chart|coat_of_arms/i.test(src)) return;
        byTitle[p.title] = src;
      });
      for (const id of batch) {
        let q = (WIKI_ALIAS[id] || (id[0].toUpperCase() + id.slice(1))).replace(/_/g, " ");
        q = norm[q] || q;
        q = redir[q] || q;
        if (byTitle[q]) photos[id] = byTitle[q];
      }
    } catch (e) {}
    await new Promise((r) => setTimeout(r, 250));
  }

  const out = "// Проверенные открытые фотографии (Wikimedia) для конкретных предметных существительных\n" +
    "window.VOCAB_PHOTOS = " + JSON.stringify(photos, null, 2) + ";\n";
  fs.writeFileSync(path.join(vocabDir, "photos.js"), out, "utf8");
  console.log("Saved vocab/photos.js with", Object.keys(photos).length, "verified concrete noun photos!");
})();
