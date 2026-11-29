// Theme toggle + mobile menu. No dependencies.
(function () {
  var root = document.documentElement;

  // ---- Theme ----
  var themeBtn = document.getElementById("theme-toggle");
  function syncThemeBtn() {
    if (themeBtn) themeBtn.setAttribute("aria-pressed", String(root.classList.contains("dark")));
  }
  if (themeBtn) {
    syncThemeBtn();
    themeBtn.addEventListener("click", function () {
      var dark = root.classList.toggle("dark");
      try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) { }
      syncThemeBtn();
    });
  }

  // ---- Mobile menu ----
  var menuBtn = document.getElementById("menu-toggle");
  var nav = document.getElementById("site-nav");
  if (!menuBtn || !nav) return;

  function setMenu(open) {
    nav.setAttribute("data-open", String(open));
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  menuBtn.addEventListener("click", function () {
    setMenu(nav.getAttribute("data-open") !== "true");
  });
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.getAttribute("data-open") === "true") {
      setMenu(false);
      menuBtn.focus();
    }
  });
  window.matchMedia("(min-width: 48rem)").addEventListener("change", function (e) {
    if (e.matches) setMenu(false);
  });
})();
