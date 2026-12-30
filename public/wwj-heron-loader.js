/**
 * Heron wipe — home only, 3s. Force: ?wwj_heron=1 · skip: ?wwj_heron=0
 */
(function () {
  "use strict";
  var WIPE_MS = 3000;
  var FADE_MS = 420;
  var WATCHDOG_MS = WIPE_MS + FADE_MS + 800;
  var KEY = "wwj-heron-loader-v4";
  var HOME =
    location.pathname === "/" ||
    location.pathname === "/home" ||
    location.pathname === "/home/";

  if (window.__wwjHeronLoaderInit) return;
  window.__wwjHeronLoaderInit = true;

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

  function unlockScroll() {
    document.documentElement.classList.remove("wwj-loader-lock");
    document.body.classList.remove("wwj-loader-lock");
    document.documentElement.style.removeProperty("overflow");
    document.body.style.removeProperty("overflow");
  }

  function wipeMs() {
    return prefersReduced() ? 500 : WIPE_MS;
  }

  function onTop(el) {
    if (!el || !document.body) return;
    document.body.appendChild(el);
  }

  function teardown(el) {
    unlockScroll();
    if (!el) return;
    el.classList.add("is-teardown");
    if (el.parentNode) el.parentNode.removeChild(el);
  }

  function finish(el) {
    if (!el || el.getAttribute("data-wwj-heron-done") === "1") return;
    el.setAttribute("data-wwj-heron-done", "1");
    el.classList.add("is-done");
    el.removeAttribute("aria-busy");
    unlockScroll();
    try {
      sessionStorage.setItem(KEY, "1");
    } catch (e) {}
    window.setTimeout(function () {
      teardown(el);
    }, FADE_MS);
  }

  function mount() {
    if (!shouldRun()) {
      unlockScroll();
      return;
    }
    if (!document.body) {
      window.setTimeout(mount, 16);
      return;
    }

    var existing = document.getElementById("wwj-heron-loader");
    if (existing) {
      if (existing.getAttribute("data-wwj-heron-done") === "1") {
        teardown(existing);
      }
      return;
    }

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

    var img = el.querySelector(".wwj-heron-loader__bird");
    var started = false;
    var watchdog = window.setTimeout(function () {
      finish(el);
    }, WATCHDOG_MS);

    function play() {
      if (started) return;
      started = true;
      onTop(el);
      window.requestAnimationFrame(function () {
        el.classList.add("is-wiping");
      });
      var total = wipeMs() + FADE_MS;
      window.setTimeout(function () {
        window.clearTimeout(watchdog);
        finish(el);
      }, total);
    }

    if (img && img.complete && img.naturalWidth > 0) {
      play();
    } else if (img) {
      img.addEventListener("load", play, { once: true });
      img.addEventListener("error", play, { once: true });
      window.setTimeout(play, 700);
    } else {
      play();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  } else {
    mount();
  }

  window.addEventListener("pageshow", function (ev) {
    if (ev.persisted) unlockScroll();
  });
})();