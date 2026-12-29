/* Hamsa Elassal portfolio — the hero being built by cursors.
   A few named pointers assemble the top of the page: one drags a panel in, one
   types the headline word by word, one fills the panel and brings the rest in.
   Then it holds, resets and builds again. Decorative only: the layer is
   aria-hidden, takes no clicks, and never starts under reduced motion. It also
   stops for good the moment anyone touches the page. */
(function () {
  "use strict";

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hero = document.querySelector(".hero");
  var title = hero && hero.querySelector(".hero-title");
  if (!hero || !title || reduce) return;
  if (!("animate" in Element.prototype)) return;

  var eyebrow = hero.querySelector(".eyebrow");
  var sub = hero.querySelector(".hero-sub");
  var cta = hero.querySelector(".hero-cta");
  var game = hero.querySelector(".hero-game");
  var inner = hero.querySelector(".hero-inner");

  var MOBILE = window.innerWidth <= 640;
  var LABELS = { en: ["Hamsa", "visitor"], ar: ["همسة", "زائر"] };

  /* ---------- the layer ---------- */
  var layer = document.createElement("div");
  layer.className = "build-layer";
  layer.setAttribute("aria-hidden", "true");
  document.body.appendChild(layer);

  var panel = document.createElement("div");
  panel.className = "hb-panel";
  panel.innerHTML =
    '<p class="hb-panel-title"><span></span></p>' +
    '<div class="hb-bar"><i style="--w:62%"></i></div>' +
    '<div class="hb-bar"><i style="--w:84%"></i></div>' +
    '<div class="hb-bar"><i style="--w:41%"></i></div>';
  panel.querySelector(".hb-panel-title span").textContent = "Dashboard";
  if (!MOBILE) layer.appendChild(panel);

  function docRect(el) {
    var r = el.getBoundingClientRect();
    return { l: r.left + window.scrollX, t: r.top + window.scrollY, r: r.right + window.scrollX, b: r.bottom + window.scrollY, w: r.width, h: r.height };
  }

  /* ---------- cursors ---------- */
  var SVG = '<svg class="cf-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 2.8l12.4 8.2-5.5.9 3.1 6.4-2.3 1.1-3.1-6.4-4.6 3.6z" fill="currentColor" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg>';

  function makeCursor(nameIndex, color, opacity) {
    var el = document.createElement("div");
    el.className = "cf-cursor";
    el.style.width = el.style.height = (MOBILE ? 16 : 19) + "px";
    el.style.color = color;
    el.style.setProperty("--cf-opacity", opacity);
    el.innerHTML = SVG;
    if (nameIndex !== null) {
      var tag = document.createElement("span");
      tag.className = "cf-label";
      tag.setAttribute("data-tag", String(nameIndex));
      el.appendChild(tag);
    }
    layer.appendChild(el);
    return el;
  }

  var A = MOBILE ? null : makeCursor(0, "#9000c5", 0.9);   /* drags the panel */
  var B = makeCursor(MOBILE ? 0 : 1, "#9000c5", 0.85);      /* types the headline */
  var C = MOBILE ? makeCursor(1, "#b45cd6", 0.8) : makeCursor(null, "#b45cd6", 0.75); /* brings the rest in */

  function setTags() {
    var words = LABELS[document.documentElement.lang === "ar" ? "ar" : "en"];
    layer.querySelectorAll(".cf-label").forEach(function (t) {
      t.textContent = words[parseInt(t.getAttribute("data-tag"), 10)] || "";
    });
  }

  /* ---------- the headline, split into words (text stays identical) ---------- */
  var hosts = Array.prototype.slice.call(title.querySelectorAll("[data-ar]"));
  var words = [];

  function normalise() {
    hosts.forEach(function (h) {
      if (h.classList.contains("hb-split")) h.textContent = h.textContent;
    });
  }

  function split() {
    normalise();
    words = [];
    hosts.forEach(function (h) {
      /* the gradient phrase keeps its own box: splitting it would break the
         background-clip:text gradient, so it arrives as one piece */
      if (h.classList.contains("grad-text")) { words.push(h); return; }
      h.classList.add("hb-split");
      var parts = h.textContent.split(/(\s+)/);
      var frag = document.createDocumentFragment();
      parts.forEach(function (p) {
        if (!p) return;
        if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
        var w = document.createElement("span");
        w.className = "hb-word";
        w.textContent = p;
        frag.appendChild(w);
        words.push(w);
      });
      h.textContent = "";
      h.appendChild(frag);
    });
  }

  /* ---------- animation helpers ---------- */
  var timers = [];
  function at(ms, fn) { timers.push(setTimeout(fn, ms)); }
  function clearTimers() { timers.forEach(clearTimeout); timers = []; }
  function anim(el, frames, opts) {
    if (!el) return null;
    return el.animate(frames, Object.assign({ fill: "both" }, opts || {}));
  }
  function hide(el, dy) {
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(" + (dy || 10) + "px)";
  }
  function show(el, duration, delay) {
    if (!el) return;
    el.style.opacity = "";
    el.style.transform = "";
    anim(el, [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }],
      { duration: duration || 420, delay: delay || 0, easing: "cubic-bezier(.2,.7,.2,1)" });
  }

  var stopped = false;
  var cycleTimer = null;

  function place(x, y) {
    return "translate3d(" + x + "px," + y + "px,0)";
  }

  function cancelAll() {
    layer.getAnimations({ subtree: true }).forEach(function (a) { a.cancel(); });
    [title, eyebrow, sub, cta, game].forEach(function (el) {
      if (el && el.getAnimations) el.getAnimations().forEach(function (a) { a.cancel(); });
    });
  }

  function run() {
    if (stopped) return;
    clearTimers();
    cancelAll();
    split();
    setTags();

    var tRect = docRect(title);
    var pRect = docRect(inner);
    var panelW = 210, panelH = 132;
    var restX = Math.min(pRect.r + 28, window.innerWidth - panelW - 18);
    var restY = Math.max(tRect.t + 8, 96);

    /* reset */
    words.forEach(function (w) { w.style.opacity = "0"; w.style.transform = "translateY(8px)"; });
    hide(eyebrow, 8); hide(sub, 12); hide(cta, 14); hide(game, 14);
    [A, B, C].forEach(function (c) { if (c) c.style.opacity = "0"; });

    if (panel.parentNode) {
      panel.style.opacity = "0";
      panel.style.transform = place(-panelW - 60, restY + 40);
    }

    /* 1. the panel is dragged in */
    var t0 = 350;
    if (A && panel.parentNode) {
      at(t0, function () {
        A.style.opacity = "0.9";
        anim(A, [{ transform: place(-panelW - 30, restY + 60) }, { transform: place(restX - 26, restY + 24) }],
          { duration: 2100, easing: "cubic-bezier(.45,.05,.2,1)" });
        panel.style.opacity = "1";
        anim(panel, [{ transform: place(-panelW - 60, restY + 40) }, { transform: place(restX, restY) }],
          { duration: 2100, easing: "cubic-bezier(.45,.05,.2,1)" });
        anim(panel, [{ boxShadow: "0 18px 40px rgba(17,7,42,.12)" }, { boxShadow: "0 22px 46px rgba(144,0,197,.22)" }, { boxShadow: "0 18px 40px rgba(17,7,42,.12)" }],
          { duration: 700, delay: 2100 });
      });
    }

    /* 2. the headline is typed, word by word, the cursor following it */
    var typeStart = panel.parentNode ? 2600 : 700;
    var step = MOBILE ? 130 : 95;
    at(typeStart, function () {
      B.style.opacity = "0.85";
      var first = words[0] ? docRect(words[0]) : tRect;
      anim(B, [{ transform: place(first.l - 6, first.t - 6) }], { duration: 1 });
      words.forEach(function (w, i) {
        var r = docRect(w);
        anim(w, [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }],
          { duration: 260, delay: i * step, easing: "cubic-bezier(.2,.7,.2,1)" });
        anim(B, [{ transform: place(r.l + r.w - 4, r.t + r.h - 6) }],
          { duration: 190, delay: i * step, easing: "cubic-bezier(.3,.1,.2,1)" });
      });
    });

    var afterType = typeStart + words.length * step + 250;

    /* 3. the panel fills in, and the rest of the hero arrives */
    at(afterType, function () {
      var bars = panel.querySelectorAll(".hb-bar i");
      Array.prototype.forEach.call(bars, function (bar, i) {
        var target = bar.style.getPropertyValue("--w") || "60%";
        anim(bar, [{ width: "0%" }, { width: target }], { duration: 520, delay: i * 160, easing: "cubic-bezier(.2,.7,.2,1)" });
      });
      if (C) {
        var pr = panel.parentNode ? docRect(panel) : docRect(sub);
        C.style.opacity = "0.8";
        anim(C, [{ transform: place(pr.l + 30, pr.b + 26) }, { transform: place(pr.l + pr.w * 0.6, pr.t + pr.h * 0.45) }],
          { duration: 900, easing: "cubic-bezier(.4,.05,.2,1)" });
      }
      show(eyebrow, 380, 60);
      show(sub, 460, 220);
    });

    /* 4. the buttons land last, so they are only ever briefly faint */
    at(afterType + 620, function () {
      show(cta, 420, 0);
      show(game, 380, 120);
    });

    /* 5. hold, then build again */
    var holdStart = afterType + 1400;
    at(holdStart + 2600, function () { [A, B, C].forEach(function (c) { if (c) anim(c, [{ opacity: getComputedStyle(c).opacity }, { opacity: 0 }], { duration: 500 }); }); });
    at(holdStart + 4200, function () {
      if (stopped) return;
      words.forEach(function (w) { anim(w, [{ opacity: 1 }, { opacity: 0 }], { duration: 260 }); });
      [eyebrow, sub, cta, game].forEach(function (el) { if (el) anim(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 220 }); });
      if (panel.parentNode) anim(panel, [{ opacity: 1 }, { opacity: 0 }], { duration: 260 });
      cycleTimer = setTimeout(run, 900);
    });
  }

  /* ---------- once anyone touches the page, settle for good ---------- */
  function finish() {
    if (stopped) return;
    stopped = true;
    clearTimers();
    if (cycleTimer) clearTimeout(cycleTimer);
    split();
    layer.getAnimations({ subtree: true }).forEach(function (a) { a.cancel(); });
    words.forEach(function (w) { w.style.opacity = ""; w.style.transform = ""; });
    [eyebrow, sub, cta, game, panel].forEach(function (el) { if (el) { el.style.opacity = ""; el.style.transform = ""; } });
    [A, B, C].forEach(function (c) { if (c) c.style.opacity = "0"; });
  }

  function onTouch(ev) {
    /* switching language is not "using the page": let the build run again in
       the new language instead of switching the animation off for good */
    if (ev.target && ev.target.closest && ev.target.closest("#langToggle")) return;
    finish();
  }
  ["pointerdown", "keydown", "wheel", "touchstart"].forEach(function (ev) {
    window.addEventListener(ev, onTouch, { passive: true });
  });
  document.addEventListener("visibilitychange", function () { if (document.hidden) finish(); });

  var langTimer = null;
  new MutationObserver(function () {
    setTags();
    clearTimeout(langTimer);
    langTimer = setTimeout(function () { if (!stopped) { clearTimers(); run(); } else { split(); } }, 220);
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  run();
})();
