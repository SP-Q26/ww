/**
 * Home: hero + pinned contest note under Live on forty acres (landing JSON + program).
 */
(function () {
  var LANDING_URL = "/wwj-landing.v1.json";
  var LEDGER_SEL = "#wwj-wildlife-ledger";
  var HOME =
    location.pathname === "/" ||
    location.pathname === "/home" ||
    location.pathname === "/home/";

  function doc() {
    if (typeof wwLib !== "undefined" && wwLib.getFrontDocument) {
      try {
        return wwLib.getFrontDocument();
      } catch (e) {}
    }
    return document;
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

  function removeContestRail() {
    var rail = document.getElementById("wwj-contest-rail");
    if (rail && rail.parentNode) rail.parentNode.removeChild(rail);
    document.documentElement.classList.remove("wwj-has-contest-rail");
  }

  function mergeContestNote(landing, program) {
    var note = landing && landing.contestNote;
    if (!note || note.enabled === false) return null;
    var out = {
      enabled: true,
      emoji: note.emoji || (program && program.display_emoji) || "🤖💍",
      kicker: note.kicker || "Pinned · AI Dream Wedding",
      title: note.title || "An AI is getting married (on the page)",
      dek: note.dek || "",
      ctaRules: note.ctaRules || "Rules",
      ctaSubmit: note.ctaSubmit || "Submit",
      rulesHref:
        note.rulesHref ||
        (program && program.links && program.links.manifest) ||
        "/agent/dream-wedding-program.v1.json",
      submitHref:
        note.submitHref ||
        (program && program.intake && program.intake.submit_post) ||
        "/api/dream-wedding-submit",
    };
    if (program && program.contest_year) {
      out.kicker = out.kicker + " · " + program.contest_year;
    }
    return out;
  }

  function setMeta(attr, key, value) {
    if (!value) return;
    var sel =
      attr === "name"
        ? 'meta[name="' + key + '"]'
        : 'meta[property="' + key + '"]';
    var el = document.querySelector(sel);
    if (!el) {
      el = document.createElement("meta");
      if (attr === "name") el.setAttribute("name", key);
      else el.setAttribute("property", key);
      document.head.appendChild(el);
    }
    el.setAttribute("content", value);
  }

  function applyHomeSeo(seo) {
    if (!HOME || !seo) return;
    if (seo.title) {
      document.title = seo.title;
      setMeta("property", "og:title", seo.title);
      setMeta("name", "twitter:title", seo.title);
    }
    if (seo.description) {
      setMeta("name", "description", seo.description);
      setMeta("property", "og:description", seo.description);
      setMeta("name", "twitter:description", seo.description);
    }
    if (seo.keywords) setMeta("name", "keywords", seo.keywords);
    if (seo.ogImageAlt) setMeta("property", "og:image:alt", seo.ogImageAlt);
    setMeta("property", "og:url", location.origin + "/");
    setMeta("property", "og:type", "website");
  }

  function mountContestPinned(note) {
    if (!note) return false;
    var d = doc();
    var ledger = d.querySelector(LEDGER_SEL);
    if (!ledger) return false;

    var pin = ledger.querySelector("#wwj-contest-pinned");
    if (!pin) {
      pin = d.createElement("article");
      pin.id = "wwj-contest-pinned";
      pin.className = "wwj-contest-pinned";
      pin.setAttribute("aria-labelledby", "wwj-contest-pinned-title");
      var train = ledger.querySelector(".wwj-wildlife-train");
      if (train && train.nextSibling) {
        ledger.insertBefore(pin, train.nextSibling);
      } else if (train) {
        ledger.appendChild(pin);
      } else {
        ledger.insertBefore(pin, ledger.firstChild);
      }
    }

    var sig =
      note.title + "|" + note.dek + "|" + note.kicker + "|" + note.rulesHref;
    if (pin.getAttribute("data-wwj-sig") === sig) return true;
    pin.setAttribute("data-wwj-sig", sig);

    pin.innerHTML =
      '<div class="wwj-contest-pinned__row">' +
      '<span class="wwj-contest-pinned__emoji" aria-hidden="true">' +
      (note.emoji || "") +
      "</span>" +
      '<div class="wwj-contest-pinned__text">' +
      '<p class="wwj-contest-pinned__kicker wwj-cue--secondary">' +
      escapeHtml(note.kicker) +
      "</p>" +
      '<p class="wwj-contest-pinned__title" id="wwj-contest-pinned-title">' +
      escapeHtml(note.title) +
      "</p>" +
      '<p class="wwj-contest-pinned__dek">' +
      escapeHtml(note.dek) +
      "</p>" +
      "</div>" +
      '<div class="wwj-contest-pinned__actions">' +
      '<a href="' +
      escapeAttr(note.rulesHref) +
      '">' +
      escapeHtml(note.ctaRules) +
      "</a>" +
      '<a href="' +
      escapeAttr(note.submitHref) +
      '">' +
      escapeHtml(note.ctaSubmit) +
      "</a>" +
      "</div>" +
      "</div>";

    return true;
  }

  function applyHeroCopy(landing) {
    document.body.classList.add("wwj-site");
    var app = document.getElementById("app");
    if (!app) return false;

    var h1 = app.querySelector("h1");
    if (h1 && landing.hero && landing.hero.title) {
      h1.textContent = landing.hero.title;
    }
    if (landing.hero && landing.hero.subline) {
      var sub =
        h1 &&
        (h1.nextElementSibling ||
          (h1.parentElement && h1.parentElement.querySelector("p")));
      if (sub && sub.tagName === "P") sub.textContent = landing.hero.subline;
    }

    if (landing.replacePatterns) {
      landing.replacePatterns.forEach(function (pair) {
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
    return true;
  }

  function boot(landing, program) {
    removeContestRail();
    var note = HOME ? mergeContestNote(landing, program) : null;
    applyHomeSeo(landing.seo);

    function tick() {
      applyHeroCopy(landing);
      if (note) mountContestPinned(note);
    }

    tick();

    var app = document.getElementById("app");
    if (app) {
      var appObs = new MutationObserver(tick);
      appObs.observe(app, { childList: true, subtree: true });
    }

    var scans = 0;
    function pollLedger() {
      tick();
      scans++;
      if (doc().querySelector(LEDGER_SEL + " #wwj-contest-pinned") || scans > 200) return;
      window.setTimeout(pollLedger, 80);
    }
    pollLedger();

    window.addEventListener("wwj-spa-nav", tick);
    window.addEventListener("wwj-wildlife-train-ready", tick);
  }

  function start() {
    fetch(LANDING_URL, { credentials: "same-origin" })
      .then(function (r) {
        return r.ok ? r.json() : null;
      })
      .then(function (landing) {
        if (!landing) return null;
        var manifest =
          landing.programManifest || "/agent/dream-wedding-program.v1.json";
        return fetch(manifest, { credentials: "same-origin" })
          .then(function (r) {
            return r.ok ? r.json() : null;
          })
          .then(function (program) {
            return { landing: landing, program: program };
          });
      })
      .then(function (bundle) {
        if (!bundle) return;
        if (document.readyState === "loading") {
          document.addEventListener("DOMContentLoaded", function () {
            boot(bundle.landing, bundle.program);
          });
        } else {
          boot(bundle.landing, bundle.program);
        }
      })
      .catch(function () {});
  }

  start();
})();