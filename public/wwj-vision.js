/**
 * WWJ · vision-mode toggle (fleet: data-vision + localStorage vision-mode)
 */
(function () {
  "use strict";
  var STORAGE_KEY = "vision-mode";
  if (window.__wwjVisionInit) return;
  window.__wwjVisionInit = true;

  function readMode() {
    try {
      var m = localStorage.getItem(STORAGE_KEY);
      return m === "cb-safe" ? "cb-safe" : "default";
    } catch (e) {
      return "default";
    }
  }

  function applyMode(mode) {
    var m = mode === "cb-safe" ? "cb-safe" : "default";
    document.documentElement.setAttribute("data-vision", m);
    try {
      localStorage.setItem(STORAGE_KEY, m);
    } catch (e) {}
    var btn = document.getElementById("wwj-vision-toggle");
    if (btn) {
      var on = m === "cb-safe";
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.classList.toggle("wwj-vision-toggle--on", on);
      var state = btn.querySelector(".wwj-vision-toggle__state");
      if (state) state.textContent = on ? "CB-safe cues on" : "Default color";
    }
  }

  function ensureMainTarget() {
    var app = document.getElementById("app");
    if (!app) return;
    app.setAttribute("role", "main");
    app.setAttribute("tabindex", "-1");
    app.classList.add("wwj-site-main");
  }

  function ensureSkipLink() {
    if (document.getElementById("wwj-skip-link")) return;
    var a = document.createElement("a");
    a.id = "wwj-skip-link";
    a.className = "wwj-skip-link";
    a.href = "#app";
    a.textContent = "Skip to main content";
    document.body.insertBefore(a, document.body.firstChild);
  }

  function ensureToggle() {
    if (document.getElementById("wwj-vision-toggle")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "wwj-vision-toggle";
    btn.className = "wwj-vision-toggle";
    btn.setAttribute("aria-pressed", "false");
    btn.innerHTML =
      '<span class="wwj-vision-toggle__label">Vision mode</span>' +
      '<span class="wwj-vision-toggle__state">Default color</span>';
    btn.addEventListener("click", function () {
      applyMode(readMode() === "cb-safe" ? "default" : "cb-safe");
    });
    document.body.appendChild(btn);
    applyMode(readMode());
  }

  function boot() {
    document.body.classList.add("wwj-site");
    applyMode(readMode());
    ensureMainTarget();
    ensureSkipLink();
    ensureToggle();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
  window.addEventListener("wwj-spa-nav", function () {
    ensureMainTarget();
  });
})();