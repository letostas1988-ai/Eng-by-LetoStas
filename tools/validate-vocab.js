// Валидирует все чанки vocab/r01.js..r50.js и собирает лёгкий vocab/index.js для мгновенного поиска и карты слов
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const vocabDir = path.join(__dirname, "..", "vocab");
if (!fs.existsSync(vocabDir)) fs.mkdirSync(vocabDir, { recursive: true });

const files = fs.readdirSync(vocabDir).filter((f) => /^r\d\d\.js$/.test(f)).sort();
const index = [];
let errors = 0;

for (const file of files) {
  const rangeNum = parseInt(file.slice(1, 3), 10);
  const fullPath = path.join(vocabDir, file);
  const ctx = { window: { VOCAB_CHUNKS: {} } };
  try {
    vm.runInNewContext(fs.readFileSync(fullPath, "utf8"), ctx);
  } catch (e) {
    console.error(`[SYNTAX ERROR] ${file}:`, e.message);
    errors++;
    continue;
  }
  const chunk = ctx.window.VOCAB_CHUNKS[rangeNum];
  if (!Array.isArray(chunk)) {
    console.error(`[ERROR] ${file}: window.VOCAB_CHUNKS[${rangeNum}] is not an array`);
    errors++;
    continue;
  }
  if (chunk.length !== 100) {
    console.warn(`[WARN] ${file}: expected 100 words, got ${chunk.length}`);
  }
  for (let i = 0; i < chunk.length; i++) {
    const r = chunk[i];
    if (!Array.isArray(r) || r.length < 8) {
      console.error(`[ERROR] ${file}[${i}]: invalid tuple length`);
      errors++;
      continue;
    }
    const [rank, word, ipa, pos, def, ru, ex, col] = r;
    if (!rank || !word || !ipa || !pos || !def || !ru || !Array.isArray(ex) || ex.length < 4 || !Array.isArray(col) || col.length < 4) {
      console.error(`[ERROR] ${file}[${i}] (${word}): missing fields or <4 examples/collocations`);
      errors++;
      continue;
    }
    index.push([rank, word, ru]);
  }
}

index.sort((a, b) => a[0] - b[0]);
const out = "// Автогенерируемый индекс общего словаря (до 5000 слов / 50 категорий по 100)\n" +
  "window.VOCAB_META = { maxRanges: 50, rangeSize: 100 };\n" +
  "window.VOCAB_INDEX = " + JSON.stringify(index) + ";\n";
fs.writeFileSync(path.join(vocabDir, "index.js"), out, "utf8");
console.log(`Validated ${files.length} chunks, ${index.length} words total, ${errors} errors.`);
if (errors > 0) process.exit(1);
