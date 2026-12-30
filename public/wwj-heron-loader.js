/**
 * Heron wipe — home only. Force: ?wwj_heron=1 · skip: ?wwj_heron=0
 */
(function () {
  "use strict";
  var KEY = "wwj-heron-loader-v3";
  var HOME =
    location.pathname === "/" ||
    location.pathname === "/home" ||
    location.pathname === "/home/";

  function qs() {
    try {
      return new URLSearchParams(location.search);
    } catch (e) {
      return null;
    }
  }

  function shouldRun() {
    if (!HOME) return false;
    var p = qs();
    if (p && p.get("wwj_heron") === "0") return false;
    if (p && p.get("wwj_heron") === "1") return true;
    try {
      if (sessionStorage.getItem(KEY) === "1") return false;
    } catch (e) {}
    return true;
  }

  function prefersReduced() {
    try {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (e) {
      return false;
    }
  }

  function onTop(el) {
    if (!el || !document.body) return;
    document.body.appendChild(el);
  }

  function mount() {
    if (!shouldRun()) return;
    if (!document.body) {
      window.setTimeout(mount, 16);
      return;
    }
    if (document.getElementById("wwj-heron-loader")) return;

    document.documentElement.classList.add("wwj-loader-lock");

    var el = document.createElement("div");
    el.id = "wwj-heron-loader";
    el.setAttribute("role", "presentation");
    el.setAttribute("aria-busy", "true");
    el.innerHTML =
      '<div class="wwj-heron-loader__veil"></div>' +
      '<div class="wwj-heron-loader__bird-wrap">' +
      '<img class="wwj-heron-loader__bird" src="/images/Heron.gif" alt="" width="300" height="300" decoding="async" fetchpriority="high" />' +
      "</div>" +
      '<p class="wwj-heron-loader__kicker">Crossing the pond</p>';

    onTop(el);

    var birdWrap = el.querySelector(".wwj-heron-loader__bird-wrap");
    var img = el.querySelector(".wwj-heron-loader__bird");
    var started = false;

    function play() {
      if (started) return;
      started = true;
      onTop(el);
      el.classList.add("is-ready");
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          el.classList.add("is-wiping");
        });
      });
      var ms = prefersReduced() ? 520 : 1900;
      window.setTimeout(finish, ms);
    }

    function finish() {
      el.classList.add("is-done");
      el.removeAttribute("aria-busy");
      try {
        sessionStorage.setItem(KEY, "1");
      } catch (e) {}
      document.documentElement.classList.remove("wwj-loader-lock");
      window.setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 400);
    }

    if (prefersReduced()) {
      play();
      return;
    }

    if (birdWrap) birdWrap.classList.add("is-preclip");
    if (img && img.complete && img.naturalWidth > 0) {
      play();
    } else if (img) {
      img.addEventListener("load", play, { once: true });
      img.addEventListener("error", play, { once: true });
      window.setTimeout(play, 600);
    } else {
      play();
    }
  }

  mount();
  window.addEventListener("load", mount);
})();