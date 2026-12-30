/**
 * Heron wipe — home only. Force: ?wwj_heron=1 · skip: ?wwj_heron=0
 */
(function () {
  "use strict";
  var KEY = "wwj-heron-loader-v2";
  var HOME =
    location.pathname === "/" ||
    location.pathname === "/home" ||
    location.pathname === "/home/";

  function rootDoc() {
    if (typeof wwLib !== "undefined" && wwLib.getFrontDocument) {
      try {
        return wwLib.getFrontDocument();
      } catch (e) {}
    }
    return document;
  }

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

  function mount() {
    if (!shouldRun()) return;

    var doc = rootDoc();
    var html = doc.documentElement;
    if (doc.getElementById("wwj-heron-loader")) return;

    html.classList.add("wwj-loader-lock");

    var el = doc.createElement("div");
    el.id = "wwj-heron-loader";
    el.setAttribute("role", "presentation");
    el.setAttribute("aria-busy", "true");
    el.innerHTML =
      '<div class="wwj-heron-loader__veil"></div>' +
      '<img class="wwj-heron-loader__bird" src="/images/Heron.gif" alt="" width="300" height="300" decoding="async" fetchpriority="high" />' +
      '<p class="wwj-heron-loader__kicker">Crossing the pond</p>';

    var parent = doc.body || html;
    parent.appendChild(el);

    var img = el.querySelector(".wwj-heron-loader__bird");
    var started = false;

    function play() {
      if (started) return;
      started = true;
      el.classList.add("is-ready");
      requestAnimationFrame(function () {
        el.classList.add("is-wiping");
      });
      var ms = prefersReduced() ? 520 : 1850;
      window.setTimeout(finish, ms);
    }

    function finish() {
      el.classList.add("is-done");
      el.removeAttribute("aria-busy");
      try {
        sessionStorage.setItem(KEY, "1");
      } catch (e) {}
      html.classList.remove("wwj-loader-lock");
      window.setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 400);
    }

    if (img && img.complete && img.naturalWidth > 0) {
      play();
    } else if (img) {
      img.addEventListener("load", play, { once: true });
      img.addEventListener("error", play, { once: true });
      window.setTimeout(play, 450);
    } else {
      play();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();