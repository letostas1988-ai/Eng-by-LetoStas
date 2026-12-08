// Автоматически прописывает локальные пути "vocab/img/<id>.webp" в 9-й элемент карточки (r[8]) во всех vocab/rXX.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const vocabDir = path.join(__dirname, "..", "vocab");
const imgDir = path.join(vocabDir, "img");

const available = new Set(
  fs.existsSync(imgDir)
    ? fs.readdirSync(imgDir).filter((f) => /\.(webp|jpg|png)$/i.test(f))
    : []
);

const byId = {};
for (const f of available) {
  const id = f.replace(/\.(webp|jpg|png)$/i, "").toLowerCase();
  byId[id] = `vocab/img/${f}`;
}

const files = fs.readdirSync(vocabDir).filter((f) => /^r\d\d\.js$/.test(f)).sort();
let updatedWords = 0;

function formatEntry(r) {
  const head = [r[0], r[1], r[2], r[3], r[4], r[5]].map((x) => JSON.stringify(x)).join(", ");
  const ex = r[6].map((p) => "    " + JSON.stringify(p)).join(",\n");
  const col = r[7].map((p) => "    " + JSON.stringify(p)).join(",\n");
  const imgPart = r[8] ? `, ${JSON.stringify(r[8])}` : "";
  return `  [${head}, [\n${ex}\n  ], [\n${col}\n  ]${imgPart}]`;
}

for (const file of files) {
  const rangeNum = parseInt(file.slice(1, 3), 10);
  const fullPath = path.join(vocabDir, file);
  const ctx = { window: { VOCAB_CHUNKS: {} } };
  vm.runInNewContext(fs.readFileSync(fullPath, "utf8"), ctx);
  const chunk = ctx.window.VOCAB_CHUNKS[rangeNum] || [];
  let changed = false;

  for (const r of chunk) {
    const id = String(r[1]).toLowerCase();
    if (byId[id]) {
      const existingBase = r[8] ? String(r[8]).split("?")[0] : "";
      if (existingBase !== byId[id]) {
        r[8] = byId[id];
        changed = true;
      }
      updatedWords++;
    }
  }

  if (changed) {
    const body = chunk.map(formatEntry).join(",\n");
    const out =
      "window.VOCAB_CHUNKS = window.VOCAB_CHUNKS || {};\n" +
      `window.VOCAB_CHUNKS[${rangeNum}] = [\n${body}\n];\n`;
    fs.writeFileSync(fullPath, out, "utf8");
    console.log(`Updated ${file}`);
  }
}

console.log(`Linked ${updatedWords} local images across ${files.length} chunks.`);
