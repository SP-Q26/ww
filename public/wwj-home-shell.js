/**
 * Home: hero copy + 🤖💍 contest pin directly above #ww-deck (sticky under hero scroll).
 */
(function () {
  var COPY_URL = "/wwj-home-copy.v1.json";
  var HOME =
    location.pathname === "/" ||
    location.pathname === "/home" ||
    location.pathname === "/home/";

  function findDeckRoot(app) {
    if (!app) return null;
    return (
      app.querySelector("#ww-deck") ||
      document.getElementById("ww-deck") ||
      app.querySelector('[id^="ww-deck"]')
    );
  }

  function findHeroBlock(app) {
    var h1 = app.querySelector("h1");
    if (!h1) return null;
    return h1.closest("section") || h1.parentElement;
  }

  function applyCopy(copy) {
    document.body.classList.add("wwj-site");
    var app = document.getElementById("app");
    if (!app) return false;

    var h1 = app.querySelector("h1");
    if (h1 && copy.hero && copy.hero.title) h1.textContent = copy.hero.title;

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

    if (!HOME || !copy.contestPin) return true;
    if (document.getElementById("wwj-contest-pin")) return true;

    var deck = findDeckRoot(app);
    var mount = deck && deck.parentNode ? deck.parentNode : app;
    var pin = document.createElement("aside");
    pin.id = "wwj-contest-pin";
    pin.className = "wwj-contest-pin";
    pin.setAttribute("aria-labelledby", "wwj-contest-pin-title");

    var cp = copy.contestPin;
    var emoji = cp.emoji
      ? '<span class="wwj-contest-pin__emoji" aria-hidden="true">' + cp.emoji + "</span>"
      : "";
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

    if (deck && deck.parentNode === mount) {
      mount.insertBefore(pin, deck);
    } else {
      var hero = findHeroBlock(app);
      if (hero && hero.nextSibling) {
        hero.parentNode.insertBefore(pin, hero.nextSibling);
      } else {
        app.insertBefore(pin, app.firstChild);
      }
    }
    return true;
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

  function boot(copy) {
    var app = document.getElementById("app");
    if (!app) return;

    if (applyCopy(copy)) return;

    var obs = new MutationObserver(function () {
      if (applyCopy(copy)) obs.disconnect();
    });
    obs.observe(app, { childList: true, subtree: true });

    setTimeout(function () {
      obs.disconnect();
      applyCopy(copy);
    }, 25000);
  }

  function start() {
    fetch(COPY_URL, { credentials: "same-origin" })
      .then(function (r) {
        return r.ok ? r.json() : null;
      })
      .then(function (copy) {
        if (!copy) return;
        if (document.readyState === "loading") {
          document.addEventListener("DOMContentLoaded", function () {
            boot(copy);
          });
        } else {
          boot(copy);
        }
      })
      .catch(function () {});
  }

  start();
})();