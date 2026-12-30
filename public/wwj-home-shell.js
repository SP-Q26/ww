/**
 * Home: hero + contest note from wwj-landing.v1.json (+ program manifest).
 * Contest rail mounts outside #app so Vue remounts do not drop it.
 */
(function () {
  var LANDING_URL = "/wwj-landing.v1.json";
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

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function escapeAttr(s) {
    return escapeHtml(s).replace(/"/g, "&quot;");
  }

  function mergeContestNote(landing, program) {
    var note = landing && landing.contestNote;
    if (!note || note.enabled === false) return null;
    var out = {
      enabled: true,
      emoji: note.emoji || (program && program.display_emoji) || "🤖💍",
      kicker: note.kicker || (program && program.name) || "AI Dream Wedding",
      title: note.title || "An AI is getting married—on the page",
      dek: note.dek || "",
      ctaRules: note.ctaRules || "Contest rules",
      ctaSubmit: note.ctaSubmit || "Submit (agents)",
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
    if (program && program.pilot && program.pilot.public_framing && out.dek.indexOf(program.pilot.public_framing) === -1) {
      out.dek = out.dek + " " + program.pilot.public_framing;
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

  function renderContestRail(note) {
    if (!note) return false;
    var rail = document.getElementById("wwj-contest-rail");
    if (!rail) {
      rail = document.createElement("aside");
      rail.id = "wwj-contest-rail";
      rail.className = "wwj-contest-rail";
      rail.setAttribute("aria-labelledby", "wwj-contest-rail-title");
      var app = document.getElementById("app");
      if (app && app.parentNode) {
        app.parentNode.insertBefore(rail, app);
      } else {
        document.body.appendChild(rail);
      }
    }
    var sig =
      note.title +
      "|" +
      note.dek +
      "|" +
      note.kicker +
      "|" +
      note.rulesHref +
      "|" +
      note.submitHref;
    if (rail.getAttribute("data-wwj-sig") === sig) return true;
    rail.setAttribute("data-wwj-sig", sig);

    rail.innerHTML =
      '<div class="wwj-contest-rail__inner">' +
      '<span class="wwj-contest-rail__emoji" aria-hidden="true">' +
      (note.emoji || "") +
      "</span>" +
      '<div class="wwj-contest-rail__copy">' +
      '<p class="wwj-contest-rail__kicker">' +
      escapeHtml(note.kicker) +
      "</p>" +
      '<p class="wwj-contest-rail__title" id="wwj-contest-rail-title">' +
      escapeHtml(note.title) +
      "</p>" +
      '<p class="wwj-contest-rail__dek">' +
      escapeHtml(note.dek) +
      "</p>" +
      "</div>" +
      '<div class="wwj-contest-rail__actions">' +
      '<a class="wwj-contest-rail__link" href="' +
      escapeAttr(note.rulesHref) +
      '">' +
      escapeHtml(note.ctaRules) +
      "</a>" +
      '<a class="wwj-contest-rail__link wwj-contest-rail__link--primary" href="' +
      escapeAttr(note.submitHref) +
      '">' +
      escapeHtml(note.ctaSubmit) +
      "</a>" +
      "</div>" +
      "</div>";

    document.documentElement.classList.add("wwj-has-contest-rail");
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
    var note = HOME ? mergeContestNote(landing, program) : null;

    applyHomeSeo(landing.seo);

    function tick() {
      applyHeroCopy(landing);
      if (note) renderContestRail(note);
    }

    tick();

    var app = document.getElementById("app");
    if (app) {
      var appObs = new MutationObserver(function () {
        tick();
      });
      appObs.observe(app, { childList: true, subtree: false });
    }

    var bodyObs = new MutationObserver(function () {
      if (HOME && note && !document.getElementById("wwj-contest-rail")) {
        renderContestRail(note);
      }
    });
    bodyObs.observe(document.body, { childList: true });

    window.setInterval(function () {
      if (HOME && note && !document.getElementById("wwj-contest-rail")) {
        renderContestRail(note);
      }
    }, 2000);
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
        var landing = bundle.landing;
        var program = bundle.program;
        if (!landing) return;
        if (document.readyState === "loading") {
          document.addEventListener("DOMContentLoaded", function () {
            boot(landing, program);
          });
        } else {
          boot(landing, program);
        }
      })
      .catch(function () {});
  }

  start();
})();