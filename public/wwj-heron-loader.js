/**
 * Heron wipe loader — home shell only, once per browser session.
 */
(function () {
  var LOADER_KEY = "wwj-heron-loader-v1";
  var HOME =
    location.pathname === "/" ||
    location.pathname === "/home" ||
    location.pathname === "/home/";

  function prefersReduced() {
    try {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (e) {
      return false;
    }
  }

  function finish(el) {
    document.documentElement.classList.remove("wwj-loader-lock");
    if (el && el.parentNode) el.parentNode.removeChild(el);
  }

  function start() {
    if (!HOME) return;
    try {
      if (sessionStorage.getItem(LOADER_KEY) === "1") return;
    } catch (e) {}

    var root = document.createElement("div");
    root.id = "wwj-heron-loader";
    root.setAttribute("aria-hidden", "true");
    root.innerHTML =
      '<div class="wwj-heron-loader__veil"></div>' +
      '<img class="wwj-heron-loader__bird" src="/images/Heron.gif" width="300" height="300" alt="" decoding="async" />' +
      '<p class="wwj-heron-loader__kicker">Journal loading</p>';

    document.documentElement.classList.add("wwj-loader-lock");
    (document.body || document.documentElement).appendChild(root);

    requestAnimationFrame(function () {
      root.classList.add("is-wiping");
    });

    var ms = prefersReduced() ? 600 : 1350;
    window.setTimeout(function () {
      root.classList.add("is-done");
      try {
        sessionStorage.setItem(LOADER_KEY, "1");
      } catch (e) {}
      window.setTimeout(function () {
        finish(root);
      }, 420);
    }, ms);
  }

  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start);
})();