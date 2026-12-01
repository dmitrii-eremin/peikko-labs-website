/* Peikko Labs studio page behaviour. Every feature here is an enhancement: the language
   picker is a plain <details> full of real links, so the page works with JS disabled. */
(function () {
  "use strict";

  var LANG_KEY = "peikko:lang";
  var BANNER_KEY = "peikko:langBannerDismissed";
  var pageLang = document.documentElement.lang;

  function store(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      /* private mode, blocked storage - nothing here is essential */
    }
  }

  function load(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  /* ---------- language picker ---------- */

  var picker = document.querySelector("[data-lang-picker]");

  if (picker) {
    // Remember an explicit choice, and carry the current section across.
    picker.querySelectorAll("a[hreflang]").forEach(function (a) {
      a.addEventListener("click", function () {
        store(LANG_KEY, a.getAttribute("hreflang"));
        if (location.hash) a.href = a.getAttribute("href") + location.hash;
      });
    });

    document.addEventListener("click", function (e) {
      if (picker.open && !picker.contains(e.target)) picker.open = false;
    });
    picker.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && picker.open) {
        picker.open = false;
        picker.querySelector("summary").focus();
      }
    });
  }

  /* ---------- first-visit language suggestion ---------- */

  // Never redirect automatically: offer, and let the reader decide.
  (function suggestLanguage() {
    var tpl = document.getElementById("langBannerTemplate");
    if (!tpl || !picker || load(LANG_KEY) || load(BANNER_KEY)) return;

    var available = {};
    picker.querySelectorAll("a[hreflang]").forEach(function (a) {
      available[a.getAttribute("hreflang").toLowerCase()] = a;
    });

    var preferred = null;
    var navLangs = navigator.languages || [navigator.language || ""];
    for (var i = 0; i < navLangs.length; i++) {
      var code = String(navLangs[i]).toLowerCase();
      var baseCode = code.split("-")[0];
      var match = available[code] ? code : available[baseCode] ? baseCode :
        Object.keys(available).find(function (candidate) {
          return candidate.split("-")[0] === baseCode;
        });
      if (match) {
        preferred = match;
        break;
      }
    }
    if (!preferred || preferred === pageLang.toLowerCase()) return;

    var target = available[preferred];
    var node = tpl.content.cloneNode(true);
    var banner = node.querySelector(".banner");
    var link = node.querySelector(".banner__switch");

    banner.lang = target.getAttribute("hreflang");
    node.querySelector(".banner__text").textContent = target.dataset.bannerText;
    link.textContent = target.dataset.switchLabel;
    link.href = target.getAttribute("href") + location.hash;
    link.addEventListener("click", function () {
      store(LANG_KEY, target.getAttribute("hreflang"));
    });
    node.querySelector(".banner__dismiss").addEventListener("click", function () {
      store(BANNER_KEY, "1");
      banner.remove();
    });

    document.body.appendChild(node);
  })();
})();
