/* =========================================================================
   CAVTA — trilingual mockup i18n engine
   ---------------------------------------------------------------------------
   Demonstration only. Switches UI + editorial prose between
   English (en, source/human) · Simplified Chinese (zh-Hans, LLM-translated)
   · Traditional Chinese (zh-Hant, OpenCC-converted from zh-Hans).

   Principle made visible: elements carrying a [data-i18n] key are translated;
   primary scholarly data (witness IDs, transliterations, apparatus, citations,
   and the parallel-synopsis readings) carry NO key and stay in their source
   language across every locale. Machine-translated locales surface a policy
   notice (.mt-notice) and per-section badges (.mt-badge).
   ========================================================================= */
(function () {
  var DICT = { "zh-Hans": {}, "zh-Hant": {} };
  var cache = new WeakMap();      // original English innerHTML, captured once
  var LANGS = ["en", "zh-Hans", "zh-Hant"];
  var STORE_KEY = "cafmta-lang";

  function apply(lang) {
    if (LANGS.indexOf(lang) === -1) lang = "en";
    var root = document.documentElement;
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang);

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!cache.has(el)) cache.set(el, el.innerHTML);   // english is the source of truth
      if (lang === "en") {
        el.innerHTML = cache.get(el);
      } else {
        var t = DICT[lang] && DICT[lang][el.getAttribute("data-i18n")];
        el.innerHTML = (t != null) ? t : cache.get(el);  // fall back to english if untranslated
      }
    }

    var btns = document.querySelectorAll(".langswitch button");
    for (var j = 0; j < btns.length; j++) {
      btns[j].classList.toggle("active", btns[j].getAttribute("data-setlang") === lang);
    }
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
  }

  // public entry point — pages call CAVTA_I18N({...dictionaries...})
  window.CAVTA_I18N = function (dict) {
    if (dict) { DICT["zh-Hans"] = dict["zh-Hans"] || {}; DICT["zh-Hant"] = dict["zh-Hant"] || {}; }

    document.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("[data-setlang]");
      if (b) { e.preventDefault(); apply(b.getAttribute("data-setlang")); }
    });

    var saved = "en";
    try { saved = localStorage.getItem(STORE_KEY) || "en"; } catch (e) {}
    apply(saved);
  };
})();
