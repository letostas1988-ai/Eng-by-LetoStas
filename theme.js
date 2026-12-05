// Тёмная тема: переключатель в шапке, выбор запоминается
(function () {
  const btn = document.getElementById("themeToggle");
  const apply = (d) => {
    document.documentElement.dataset.theme = d ? "dark" : "light";
    btn.textContent = d ? "☀️" : "🌙";
    try { localStorage.setItem("ps4_dark", d ? "1" : "0"); } catch (e) {}
  };
  let saved = null; try { saved = localStorage.getItem("ps4_dark"); } catch (e) {}
  apply(saved === null ? matchMedia("(prefers-color-scheme: dark)").matches : saved === "1");
  btn.onclick = () => apply(document.documentElement.dataset.theme !== "dark");
})();
