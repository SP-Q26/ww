/**
 * Home: hero/header copy + contest pin under hero (before #ww-deck).
 */
(function () {
  var COPY_URL = "/wwj-home-copy.v1.json";
  var HOME =
    location.pathname === "/" ||
    location.pathname === "/home" ||
    location.pathname === "/home/";

  function qs(sel, root) {
    return (root || document).querySelector(sel);
  }

  function textNodesH1(app) {
    if (!app) return [];
    var list = app.querySelectorAll("h1");
    return list.length ? list[0] : null;
  }

  function applyCopy(copy) {
    document.body.classList.add("wwj-site");
    var app = document.getElementById("app");
    if (!app) return;

    var h1 = textNodesH1(app);
    if (h1 && copy.hero && copy.hero.title) {
      h1.textContent = copy.hero.title;
    }

    if (copy.hero && copy.hero.subline) {
      var sub =
        h1 &&
        (h1.nextElementSibling ||
          (h1.parentElement && h1.parentElement.querySelector("p")));
      if (sub && sub.tagName === "P") sub.textContent = copy.hero.subline;
    }

    if (copy.replacePatterns) {
      copy.replacePatterns.forEach(function (pair) {
        if (!pair.match || !pair.replace) return;
        app.querySelectorAll("span, p, h1, h2, h3").forEach(function (el) {
          if (
            el.childNodes.length === 1 &&
            el.textContent &&
            el.textContent.indexOf(pair.match) !== -1
          ) {
            el.textContent = el.textContent.replace(pair.match, pair.replace);
          }
        });
      });
    }

    if (!HOME || !copy.contestPin) return;
    if (document.getElementById("wwj-contest-pin")) return;

    var anchor = document.getElementById("ww-deck");
    var mount =
      anchor && anchor.parentElement ? anchor.parentElement : app;
    var pin = document.createElement("aside");
    pin.id = "wwj-contest-pin";
    pin.className = "wwj-contest-pin";
    pin.setAttribute("aria-labelledby", "wwj-contest-pin-title");

    var cp = copy.contestPin;
    var emoji = cp.emoji ? '<span class="wwj-contest-pin__emoji" aria-hidden="true">' + cp.emoji + "</span>" : "";
    pin.innerHTML =
      emoji +
      '<p class="wwj-contest-pin__kicker">' +
      escapeHtml(cp.kicker || "") +
      "</p>" +
      '<h2 class="wwj-contest-pin__title" id="wwj-contest-pin-title">' +
      escapeHtml(cp.title || "") +
      "</h2>" +
      '<p class="wwj-contest-pin__dek">' +
      escapeHtml(cp.dek || "") +
      "</p>" +
      '<div class="wwj-contest-pin__actions">' +
      '<a class="wwj-contest-pin__btn" href="' +
      escapeAttr(cp.rulesHref || "/agent/dream-wedding-program.v1.json") +
      '">' +
      escapeHtml(cp.ctaRules || "Rules") +
      "</a>" +
      '<a class="wwj-contest-pin__btn wwj-contest-pin__btn--primary" href="' +
      escapeAttr(cp.submitHref || "/api/dream-wedding-submit") +
      '">' +
      escapeHtml(cp.ctaSubmit || "Submit") +
      "</a>" +
      "</div>";

    if (anchor && anchor.parentNode === mount) {
      mount.insertBefore(pin, anchor);
    } else {
      mount.insertBefore(pin, mount.firstChild);
    }
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function escapeAttr(s) {
    return escapeHtml(s).replace(/"/g, "&quot;");
  }

  function boot() {
    fetch(COPY_URL, { credentials: "same-origin" })
      .then(function (r) {
        return r.ok ? r.json() : null;
      })
      .then(function (copy) {
        if (!copy) copy = window.WWJ_HOME_COPY || null;
        if (!copy) return;

        var tries = 0;
        function tick() {
          if (document.getElementById("app") && document.getElementById("app").children.length) {
            applyCopy(copy);
            return;
          }
          if (tries++ < 120) setTimeout(tick, 100);
        }
        tick();
      })
      .catch(function () {});
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();