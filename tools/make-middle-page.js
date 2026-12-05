// Создаёт index-middle.html из index.html
const fs = require("fs"), p = (f) => require("path").join(__dirname, "..", f);
let h = fs.readFileSync(p("index.html"), "utf8");
const rep = (a, b) => { if (!h.includes(a)) throw new Error("not found: " + a); h = h.replace(a, b); };
rep("<title>Present Simple — Junior</title>", "<title>Present Simple — Middle</title>");
rep('<a class="brand-badge brand-badge-btn" href="index-middle.html">Junior</a>', '<a class="brand-badge brand-badge-btn" href="index.html">Middle</a>');
rep('href="vocab.html?from=index.html"', 'href="vocab.html?from=index-middle.html"');
rep("Настоящее простое время", "Расширенный курс");
rep('<script src="data.js"></script>', '<script src="data-middle.js"></script>');
fs.writeFileSync(p("index-middle.html"), h, "utf8");
console.log("ok");
