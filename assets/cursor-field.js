/* Hamsa Elassal portfolio — mouse.js style builder, slow and gradual.
   The page is never blanked all at once. The pointers draw the top of the page
   when it loads, and each section below is drawn when it comes into view: a
   pointer goes to a corner, drags a dashed frame across the block, and when the
   frame closes the content fades in inside it.
   Decorative only: aria-hidden, no clicks, nothing runs under reduced motion or
   without JavaScript, and the first tap or scroll stops it for good. */
(function () {
  "use strict";

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;
  if (!("animate" in Element.prototype) || !("IntersectionObserver" in window)) return;

  var MOBILE = window.innerWidth <= 640;
  var CURSORS = MOBILE ? 7 : 14;
  var STEP = MOBILE ? 240 : 180;

  var T_TRAVEL = 700;
  var T_FRAME_X = 620;
  var T_FRAME_Y = 560;
  var T_CORNER = 480;
  var T_FADE = 300;

  var SEL = [
    ".site-header .brand", ".site-header .nav-link", ".site-header .lang-toggle", ".site-header .btn",
    ".eyebrow", ".hero-title > span", ".hero-sub", ".hero-cta .btn", ".hero-game",
    ".toolbox-banner", ".section-title",
    ".service-card", ".process-step", ".stat-item", ".project-card", ".exp-card",
    ".cert-featured", ".edu-card", ".faq-item", ".contact-form", ".contact-card",
    ".site-footer .brand", ".site-footer h4", ".site-footer li a", ".footer-socials a"
  ].join(",");

  var layer = document.createElement("div");
  layer.className = "build-layer";
  layer.setAttribute("aria-hidden", "true");
  document.body.appendChild(layer);

  var stopped = false;
  var queue = [];
  var busy = 0;
  var cursors = [];
  var drawn = [];

  var SVG = '<svg class="cf-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 2.8l12.4 8.2-5.5.9 3.1 6.4-2.3 1.1-3.1-6.4-4.6 3.6z" fill="currentColor" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg>';
  var NAMES = {
    en: ["Hamsa", "visitor", "agent 1", "agent 2", "agent 3", "agent 4", "agent 5", "agent 6", "agent 7", "agent 8", "agent 9", "agent 10", "agent 11", "agent 12"],
    ar: ["همسة", "زائر", "وكيل ١", "وكيل ٢", "وكيل ٣", "وكيل ٤", "وكيل ٥", "وكيل ٦", "وكيل ٧", "وكيل ٨", "وكيل ٩", "وكيل ١٠", "وكيل ١١", "وكيل ١٢"]
  };
  var COLORS = ["#9000c5", "#9000c5", "#a52ad4", "#b45cd6"];

  function anim(node, frames, opts) {
    return node.animate(frames, Object.assign({ fill: "both", easing: "cubic-bezier(.33,.06,.18,1)" }, opts || {})).finished.catch(function () {});
  }
  function pos(x, y) { return "translate3d(" + x + "px," + y + "px,0)"; }
  function opacityOf(c) { return parseFloat(c.el.style.getPropertyValue("--cf-opacity")) || 0.6; }

  function makeCursor(i) {
    var el = document.createElement("div");
    el.className = "cf-cursor";
    el.style.width = el.style.height = (MOBILE ? 15 : 17) + "px";
    el.style.color = COLORS[i % COLORS.length];
    el.style.setProperty("--cf-opacity", (0.48 + (i % 4) * 0.11).toFixed(2));
    el.innerHTML = SVG;
    if (i < (MOBILE ? 4 : 8)) {
      var tag = document.createElement("span");
      tag.className = "cf-label";
      tag.setAttribute("data-i", String(i));
      el.appendChild(tag);
    }
    layer.appendChild(el);
    return { el: el, x: 0, y: 0, busy: false };
  }
  function setTags() {
    var names = NAMES[document.documentElement.lang === "ar" ? "ar" : "en"];
    layer.querySelectorAll(".cf-label").forEach(function (t) {
      t.textContent = names[parseInt(t.getAttribute("data-i"), 10)] || "";
    });
  }
  function place(c, x, y) { c.x = x; c.y = y; c.el.style.transform = pos(x, y); }
  function flyTo(c, x, y, dur) {
    return anim(c.el, [{ transform: pos(c.x, c.y) }, { transform: pos(x, y) }], { duration: dur })
      .then(function () { c.x = x; c.y = y; });
  }

  function wake() {
    var now = performance.now();
    cursors.forEach(function (c, i) {
      c.readyAt = now + i * STEP;
      setTimeout(function () {
        if (stopped) return;
        anim(c.el, [{ opacity: parseFloat(getComputedStyle(c.el).opacity) || 0 }, { opacity: opacityOf(c) }], { duration: 320 });
      }, i * STEP);
    });
  }
  function sleep() {
    cursors.forEach(function (c) {
      if (c.busy) return;
      anim(c.el, [{ opacity: opacityOf(c) }, { opacity: 0 }], { duration: 600 });
    });
  }

  function collect(scope) {
    var list = [];
    Array.prototype.forEach.call(scope.querySelectorAll(SEL), function (el) {
      if (el.closest(".build-layer") || drawn.indexOf(el) !== -1) return;
      var r = el.getBoundingClientRect();
      if (r.width < 8 || r.height < 8) return;
      list.push({ el: el, l: r.left + window.scrollX, t: r.top + window.scrollY, w: r.width, h: r.height });
    });
    return list;
  }

  function draw(c, task) {
    var rtl = document.documentElement.dir === "rtl";
    var startX = rtl ? task.l + task.w - 4 : task.l + 4;
    var startY = task.t + 4;
    var endX = rtl ? task.l + 4 : task.l + task.w - 4;
    var endY = task.t + task.h - 4;

    var frame = document.createElement("div");
    frame.className = "hb-frame";
    frame.style.left = task.l + "px";
    frame.style.top = task.t + "px";
    frame.style.width = task.w + "px";
    frame.style.height = task.h + "px";
    frame.style.transformOrigin = rtl ? "top right" : "top left";
    layer.appendChild(frame);

    return flyTo(c, startX, startY, T_TRAVEL)
      .then(function () {
        if (stopped) { frame.remove(); return; }
        return anim(frame, [{ transform: "scaleX(0) scaleY(0)" }, { transform: "scaleX(1) scaleY(0)" }], { duration: T_FRAME_X, easing: "cubic-bezier(.42,0,.25,1)" })
          .then(function () { return anim(frame, [{ transform: "scaleX(1) scaleY(0)" }, { transform: "scaleX(1) scaleY(1)" }], { duration: T_FRAME_Y, easing: "cubic-bezier(.42,0,.25,1)" }); })
          .then(function () { return flyTo(c, endX, endY, T_CORNER); });
      })
      .then(function () {
        if (stopped) { frame.remove(); return; }
        task.el.style.visibility = "";
        if (task.el.classList.contains("reveal")) {
          task.el.style.transitionDelay = "0ms";
          task.el.classList.add("visible");
        } else {
          anim(task.el, [{ opacity: 0 }, { opacity: 1 }], { duration: T_FADE, easing: "ease-out" });
        }
        anim(frame, [{ opacity: 1 }, { opacity: 0 }], { duration: 340 }).then(function () { frame.remove(); });
      });
  }

  /* ---------- the gentle tour: scroll slowly while the page builds ---------- */
  var tourRaf = null, tourLast = 0, tourRunning = false, tourDone = false, tourUserStopped = false;
  var TOUR_SPEED = 150;             /* px per second */

  function tourStart() {
    if (tourRunning || tourDone || stopped) return;
    try {
      if (sessionStorage.getItem("hamsa_tour") === "1") return;
      sessionStorage.setItem("hamsa_tour", "1");
    } catch (e) {}
    tourRunning = true;
    tourLast = 0;
    document.documentElement.style.scrollBehavior = "auto";
    tourRaf = requestAnimationFrame(tourStep);
  }

  function tourStep(ts) {
    if (!tourRunning || stopped) return;
    if (document.hidden) { tourRaf = null; return; }
    if (!tourLast) tourLast = ts;
    var dt = Math.min(64, ts - tourLast);
    tourLast = ts;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var y = window.scrollY + (TOUR_SPEED * dt) / 1000;
    if (y >= max - 1) {
      window.scrollTo(0, max);
      tourStop(true);
      return;
    }
    window.scrollTo(0, y);
    tourRaf = requestAnimationFrame(tourStep);
  }

  function tourStop(finished) {
    tourRunning = false;
    if (finished) tourDone = true;
    if (tourRaf) cancelAnimationFrame(tourRaf);
    tourRaf = null;
    document.documentElement.style.scrollBehavior = "";
  }

  function tourHalt() {
    tourUserStopped = true;
    tourDone = true;
    tourStop(true);
  }

  function pump() {
    if (stopped) return;
    var now = performance.now();
    var next = Infinity;
    for (var i = 0; i < cursors.length; i++) {
      var c = cursors[i];
      if (c.busy) continue;
      if (c.readyAt && c.readyAt > now) { next = Math.min(next, c.readyAt); continue; }
      if (!queue.length) break;
      c.busy = true;
      busy++;
      (function (cur, task) {
        draw(cur, task).then(function () {
          cur.busy = false;
          busy--;
          if (!stopped && queue.length === 0 && busy === 0) {
            sleep();
            setTimeout(function () { if (!stopped && !tourUserStopped) tourStart(); }, 700);
          } else pump();
        });
      })(c, queue.shift());
    }
    if (next < Infinity && queue.length) setTimeout(pump, Math.max(20, next - now));
  }

  function wave(tasks) {
    if (stopped || !tasks.length) return;
    tasks.forEach(function (t) { t.el.style.visibility = "hidden"; drawn.push(t.el); });
    queue = queue.concat(tasks);
    wake();
    pump();
  }

  function firstWave() {
    var all = collect(document);
    var limit = window.scrollY + window.innerHeight * 1.1;
    wave(all.filter(function (b) { return b.t < limit; }));
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting || stopped) return;
      io.unobserve(e.target);
      wave(collect(e.target));
    });
  }, { rootMargin: "0px 0px -10% 0px", threshold: 0 });

  function finish() {
    if (stopped) return;
    stopped = true;
    tourStop(true);
    layer.getAnimations({ subtree: true }).forEach(function (a) { a.cancel(); });
    layer.remove();
    drawn.forEach(function (el) {
      el.style.visibility = "";
      if (el.classList.contains("reveal")) el.classList.add("visible");
    });
  }
  function onTouch(ev) {
    if (ev.target && ev.target.closest && ev.target.closest("#langToggle")) return;
    tourHalt();
    finish();
  }
  ["pointerdown", "keydown", "wheel", "touchstart"].forEach(function (ev) {
    window.addEventListener(ev, onTouch, { passive: true });
  });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      if (tourRaf) { cancelAnimationFrame(tourRaf); tourRaf = null; }
    } else if (tourRunning && !stopped) {
      tourLast = 0;
      tourRaf = requestAnimationFrame(tourStep);
    }
  });

  var langTimer = null;
  new MutationObserver(function () {
    setTags();
    clearTimeout(langTimer);
    langTimer = setTimeout(function () {
      if (stopped) return;
      layer.getAnimations({ subtree: true }).forEach(function (a) { a.cancel(); });
      layer.innerHTML = "";
      queue = [];
      busy = 0;
      cursors = [];
      drawn = [];
      boot();
    }, 240);
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  function boot() {
    for (var i = 0; i < CURSORS; i++) cursors.push(makeCursor(i));
    setTags();
    firstWave();
    ["about", "services", "projects", "experience", "education", "faq", "contact"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) io.observe(el);
    });
  }

  setInterval(function () {
    if (stopped) return;
    if (queue.length || busy || tourRunning) { window.__stall = 0; return; }
    window.__stall = (window.__stall || 0) + 1;
    if (window.__stall > 6) finish();
  }, 2000);

  try { boot(); } catch (err) { finish(); }
})();
