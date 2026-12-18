/* =========================================================
   APP — language switch (Arabic default), page renderers,
   project filters, project workspace and small transitions.
   ========================================================= */
(function () {
  "use strict";
  const DATA = window.SITE;
  const LANG_KEY = "hamsa_lang";
  let LANG = localStorage.getItem(LANG_KEY) === "ar" ? "ar" : "en";

  /* ---------- UI strings (dynamic parts) ---------- */
  const I18N = {
    ar: {
      status: "أبحث عن فرصة عمل",
      openFile: "افتح الملف",
      backFiles: "كل الملفات",
      "action.dashboard": "افتح الداشبورد",
      "action.github": "شوف الكود على GitHub",
      "action.fun": "العب اللعبة",
      "ws.file": "الملف",
      "ws.type": "النوع",
      "ws.link": "الرابط",
      "cert.verify": "تحقق ↗",
      "cat.dashboard": "Dashboards",
      "cat.python": "Python",
      "cat.research": "Research",
      "projects.empty": "مفيش ملفات في الفئة دي."
    },
    en: {
      status: "Open to work",
      openFile: "Open file",
      backFiles: "All files",
      "action.dashboard": "Open the dashboard",
      "action.github": "View on GitHub",
      "action.fun": "Play the game",
      "ws.file": "File",
      "ws.type": "Type",
      "ws.link": "Link",
      "cert.verify": "Verify ↗",
      "cat.dashboard": "Dashboards",
      "cat.python": "Python",
      "cat.research": "Research",
      "projects.empty": "No files in this category."
    }
  };
  const t = (key) => (I18N[LANG] && I18N[LANG][key]) || key;

  const esc = (s) => String(s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  /* ---------- Static text with [data-en] / [data-en-html] ---------- */
  let staticEls = [];
  function captureStatic() {
    staticEls = Array.from(document.querySelectorAll("[data-en], [data-en-html]")).map((el) => ({
      el,
      isHtml: el.hasAttribute("data-en-html"),
      ar: el.hasAttribute("data-en-html") ? el.innerHTML : el.textContent
    }));
  }
  function applyStatic() {
    staticEls.forEach(({ el, isHtml, ar }) => {
      if (LANG === "ar") {
        if (isHtml) el.innerHTML = ar; else el.textContent = ar;
      } else {
        if (isHtml) el.innerHTML = el.getAttribute("data-en-html");
        else el.textContent = el.getAttribute("data-en");
      }
    });
  }

  /* ---------- Home: interactive role titles (fade + rise every 3s) ---------- */
  function initRole() {
    const el = document.getElementById("role");
    if (!el || !DATA.roles || !DATA.roles.length) return;
    el.textContent = DATA.roles[0];
    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let i = 0, timer = null, swapTimer = null;
    const stop = () => {
      clearInterval(timer); timer = null;
      clearTimeout(swapTimer); swapTimer = null;
      el.classList.remove("swap");
    };
    const start = () => {
      stop();
      if (mqReduce.matches) return; // reduced motion: keep the first role, no rotation
      timer = setInterval(() => {
        if (document.hidden) return;
        el.classList.add("swap");
        swapTimer = setTimeout(() => {
          i = (i + 1) % DATA.roles.length;
          el.textContent = DATA.roles[i];
          el.classList.remove("swap");
        }, 300);
      }, 3000);
    };
    if (mqReduce.addEventListener) mqReduce.addEventListener("change", () => {
      if (mqReduce.matches) { i = 0; el.textContent = DATA.roles[0]; stop(); } else start();
    });
    start();
  }

  /* ---------- About page ---------- */
  function renderFacts() {
    const box = document.getElementById("factsList");
    if (!box) return;
    box.innerHTML = DATA.facts.map((f) =>
      `<li><span>${esc(LANG === "ar" ? f.kAr : f.k)}</span><b dir="ltr">${esc(f.v[LANG])}</b></li>`
    ).join("");
  }

  function renderExperience() {
    const box = document.getElementById("xpList");
    if (!box) return;
    box.innerHTML = DATA.experience.map((e, i) =>
      `<div class="xp-item">
        <div class="xp-num">${String(i + 1).padStart(2, "0")}</div>
        <div>
          <div class="xp-top">
            <div class="xp-role">${esc(e.role)}</div>
            <div class="xp-date">${esc(e.period[LANG])}</div>
          </div>
          <div class="xp-org" dir="ltr" style="text-align:start">${esc(e.org)}</div>
          <p class="xp-desc">${esc(e.desc[LANG])}</p>
        </div>
      </div>`
    ).join("");
  }

  function renderEducation() {
    const edu = document.getElementById("eduList");
    if (edu) {
      edu.innerHTML = DATA.education.map((ed) =>
        `<div class="card edu-item">
          <div>
            <h4>${esc(ed.title)}</h4>
            <div class="org" dir="ltr" style="text-align:start">${esc(ed.org)}</div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
            <span class="date">${esc(ed.period[LANG])}</span>
            ${ed.badge ? `<span class="badge">${esc(ed.badge)}</span>` : ""}
          </div>
        </div>`
      ).join("");
    }
    const vol = document.getElementById("volList");
    if (vol) {
      vol.innerHTML = DATA.volunteer.map((v) =>
        `<div class="card vol-item">
          <div class="r">${esc(LANG === "ar" ? v.arRole : v.role)}${LANG === "ar" ? `<small>${esc(v.role)}</small>` : ""}</div>
          <div style="text-align:end">
            <div class="o">${esc(v.org)}</div>
            <span class="xp-date">${esc(v.period[LANG])}</span>
          </div>
        </div>`
      ).join("");
    }
    const cert = document.getElementById("certList");
    if (cert) {
      cert.innerHTML = DATA.certs.map((c) =>
        `<a class="card cert-item" href="${esc(c.url)}" target="_blank" rel="noopener">
          <div>
            <div class="t">${esc(c.title)}</div>
            <div class="m"><span>${esc(c.issuer)}</span><span class="date">${esc(c.date[LANG])}</span></div>
          </div>
          <span class="verify">${t("cert.verify")}</span>
        </a>`
      ).join("");
    }
  }

  /* ---------- Skills page ---------- */
  function renderSkills() {
    const box = document.getElementById("stack");
    if (!box) return;
    box.innerHTML = DATA.skills.map((s, i) =>
      `<section class="layer">
        <div class="layer-num"><small>layer</small><b>${String(i + 1).padStart(2, "0")}</b></div>
        <div class="layer-body">
          <h3 class="layer-title" dir="ltr" style="text-align:start">${esc(s.title)}</h3>
          <p class="layer-desc">${esc(s.desc[LANG])}</p>
          <div class="chips lg">${s.items.map((it) => `<span class="chip">${esc(it)}</span>`).join("")}</div>
        </div>
      </section>`
    ).join("");
  }

  /* ---------- Projects page ---------- */
  let activeFilter = "all";

  function thumb(p) {
    if (p.img) return `<img src="${esc(p.img)}" alt="${esc(p.title)}" loading="lazy">`;
    return `<div class="thumb-fallback"><div>AGORA<small>quiz game · python</small></div></div>`;
  }

  function renderProjectFiles() {
    const grid = document.getElementById("filesGrid");
    if (!grid) return;
    grid.innerHTML = DATA.projects.map((p) =>
      `<a class="file-card" href="#p-${esc(p.id)}" data-cat="${esc(p.cat)}">
        <div class="file-thumb">${thumb(p)}</div>
        <div class="file-name">
          <span class="ft"><span class="fd ${esc(p.cat)}"></span>${esc(p.file)}</span>
          ${p.action === "fun" ? `<span class="fun-badge">fun</span>` : ""}
        </div>
        <div class="file-body">
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.desc[LANG])}</p>
          <div class="foot">
            <span class="chips">${p.chips.slice(0, 2).map((c) => `<span class="chip">${esc(c)}</span>`).join("")}</span>
            <span class="open">${t("openFile")}</span>
          </div>
        </div>
      </a>`
    ).join("");

    // filter counts
    document.querySelectorAll(".filter").forEach((btn) => {
      const f = btn.dataset.filter;
      const n = f === "all" ? DATA.projects.length : DATA.projects.filter((p) => p.cat === f).length;
      const cnt = btn.querySelector(".cnt");
      if (cnt) cnt.textContent = n;
    });
  }

  function applyFilter() {
    const grid = document.getElementById("filesGrid");
    if (!grid) return;
    let shown = 0;
    grid.querySelectorAll(".file-card").forEach((card) => {
      const ok = activeFilter === "all" || card.dataset.cat === activeFilter;
      card.style.display = ok ? "" : "none";
      if (ok) shown++;
    });
    const empty = document.getElementById("gridEmpty");
    if (empty) {
      empty.textContent = t("projects.empty");
      empty.style.display = shown ? "none" : "block";
    }
  }

  function renderWorkspace(p) {
    const view = document.getElementById("projectView");
    if (!view) return;
    const host = (() => {
      try { return new URL(p.href).hostname.replace(/^www\./, ""); } catch (e) { return p.href; }
    })();
    view.innerHTML =
      `<div class="back-row">
        <a class="back-link" href="#"><span aria-hidden="true">←</span> ${t("backFiles")}</a>
        <span class="pathbar" style="margin:0">~/portfolio/projects/${esc(p.file)}</span>
      </div>
      <div class="card ws-window">
        <div class="ws-titlebar">
          <div class="ws-files">
            <span class="ws-file active">overview.md</span>
            <span class="ws-file">${esc(p.file)}</span>
            <span class="ws-file">source.url</span>
          </div>
          <a class="ws-close" href="#" aria-label="Close">✕</a>
        </div>
        <div class="ws-body">
          <div class="ws-grid">
            <div class="ws-media">${thumb(p)}</div>
            <div class="ws-info">
              <div class="ws-kind">${esc(p.kind)}</div>
              <h2>${esc(p.title)}</h2>
              <p class="ws-desc">${esc(p.desc[LANG])}</p>
              <div class="chips" style="margin-bottom:16px">${p.chips.map((c) => `<span class="chip">${esc(c)}</span>`).join("")}</div>
              <div class="ws-meta">
                <div class="row"><span>${t("ws.file")}</span><b>${esc(p.file)}</b></div>
                <div class="row"><span>${t("ws.type")}</span><b>${t("cat." + p.cat)}</b></div>
                <div class="row"><span>${t("ws.link")}</span><b>${esc(host)}</b></div>
              </div>
              <div class="ws-actions">
                <a class="btn primary" href="${esc(p.href)}" target="_blank" rel="noopener">${t("action." + p.action)} ↗</a>
              </div>
            </div>
          </div>
        </div>
      </div>`;
  }

  function renderProjectsView(scroll) {
    const index = document.getElementById("projectsIndex");
    const view = document.getElementById("projectView");
    if (!index || !view) return;
    const hash = decodeURIComponent(location.hash || "");
    const p = hash.startsWith("#p-") ? DATA.projects.find((x) => x.id === hash.slice(3)) : null;
    if (p) {
      renderWorkspace(p);
      view.classList.add("open");
      index.classList.add("hidden");
      document.title = p.title + " — Hamsa Elassal";
    } else {
      view.classList.remove("open");
      index.classList.remove("hidden");
      document.title = LANG === "ar"
        ? "المشاريع — Hamsa Hani Elassal"
        : "Projects — Hamsa Hani Elassal";
    }
    if (scroll) window.scrollTo(0, 0);
  }

  function initProjects() {
    renderProjectFiles();
    activeFilter = "all";
    document.querySelectorAll(".filter").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeFilter = btn.dataset.filter;
        applyFilter();
      });
    });
    applyFilter();
    renderProjectsView(false);
    window.addEventListener("hashchange", () => renderProjectsView(true));
  }

  /* ---------- Render current page ---------- */
  function renderPage() {
    const page = document.body.dataset.page;
    if (page === "about") { renderFacts(); renderExperience(); renderEducation(); }
    if (page === "skills") renderSkills();
    if (page === "projects") { renderProjectFiles(); applyFilter(); renderProjectsView(false); }
  }

  /* ---------- Language ---------- */
  function applyLang() {
    document.documentElement.classList.remove("lang-boot");
    document.documentElement.lang = LANG;
    document.documentElement.dir = LANG === "ar" ? "rtl" : "ltr";
    applyStatic();
    renderPage();
    const btn = document.getElementById("langBtn");
    if (btn) {
      btn.textContent = LANG === "ar" ? "EN" : "عربي";
      btn.setAttribute("aria-label", LANG === "ar" ? "Switch to English" : "التبديل إلى العربية");
    }
    const statusTxt = document.getElementById("statusText");
    if (statusTxt) statusTxt.textContent = t("status");
    localStorage.setItem(LANG_KEY, LANG);
  }

  function initLang() {
    const btn = document.getElementById("langBtn");
    if (!btn) return;
    btn.addEventListener("click", () => {
      LANG = LANG === "ar" ? "en" : "ar";
      applyLang();
      if (document.body.dataset.page === "projects") renderProjectsView(false);
    });
  }

  /* ---------- Smooth page transitions ---------- */
  function initTransitions() {
    const main = document.querySelector("main");
    if (main) main.classList.add("page-enter");
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a");
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href || a.target === "_blank") return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (!/\.html(\?|#|$)/.test(href)) return;
      if (location.protocol === "file:") return; // keep file preview simple
      e.preventDefault();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { location.href = href; return; }
      if (main) main.classList.add("page-leave");
      setTimeout(() => { location.href = href; }, 200);
    });
  }

  /* ---------- Mouse & motion effects ----------
     Home spotlight, light parallax and card tilt. (The mouse pointer stays the normal one.)
     All of it is off on touch devices and with prefers-reduced-motion.
     Only transform / opacity / CSS variables are changed (no layout work). */
  function initMotion() {
    const root = document.documentElement;
    const mqFine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const active = () => mqFine.matches && !mqReduce.matches;

    // spotlight — home page only
    let spot = null;
    if (document.body.dataset.page === "home") {
      spot = document.createElement("div");
      spot.className = "spotlight";
      spot.setAttribute("aria-hidden", "true");
      document.body.appendChild(spot);
    }

    // parallax targets: hero statement, role line, profile panel, project cards (4–6px)
    const targets = [];
    function collectTargets() {
      targets.length = 0;
      const add = (sel, depth) => document.querySelectorAll(sel).forEach((el) => {
        el.classList.add("parallax");
        targets.push({ el, depth });
      });
      add(".hero-statement", 5);
      add(".hook", 4);
      add(".profile-panel", 5);
      document.querySelectorAll(".file-card").forEach((el) => targets.push({ el, depth: 4 }));
    }
    collectTargets();

    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let raf = 0, shown = false, tiltRaf = 0, tiltCard = null, tx = 0, ty = 0;

    function frame() {
      raf = 0;
      if (!active()) return;
      if (spot) spot.style.transform = "translate3d(" + (mx - 300).toFixed(2) + "px," + (my - 300).toFixed(2) + "px,0)";
      // light parallax
      const nx = (mx / window.innerWidth - 0.5) * 2;
      const ny = (my / window.innerHeight - 0.5) * 2;
      for (const t of targets) {
        t.el.style.setProperty("--px", (nx * t.depth).toFixed(2) + "px");
        t.el.style.setProperty("--py", (ny * t.depth).toFixed(2) + "px");
      }
    }

    function onMove(e) {
      if (!active()) return;
      if (e.pointerType === "touch") return;
      mx = e.clientX; my = e.clientY;
      if (!shown) {
        shown = true;
        if (spot) spot.style.opacity = "1";
      }
      if (!raf) raf = requestAnimationFrame(frame);
    }
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", () => {
      shown = false;
      if (spot) spot.style.opacity = "0";
    });

    // tilt on project cards: about 3 degrees each way, following the pointer
    document.addEventListener("pointermove", (e) => {
      if (!active() || e.pointerType === "touch") return;
      const t = e.target;
      const card = t && t.closest ? t.closest(".file-card") : null;
      if (!card) return;
      tiltCard = card; tx = e.clientX; ty = e.clientY;
      if (tiltRaf) return;
      tiltRaf = requestAnimationFrame(() => {
        tiltRaf = 0;
        if (!tiltCard || !active()) return;
        const r = tiltCard.getBoundingClientRect();
        const px = (tx - r.left) / r.width - 0.5;
        const py = (ty - r.top) / r.height - 0.5;
        tiltCard.style.setProperty("--ry", (px * 6).toFixed(2) + "deg");
        tiltCard.style.setProperty("--rx", (-py * 6).toFixed(2) + "deg");
      });
    }, { passive: true });
    const resetCard = (card) => {
      if (!card) return;
      card.style.removeProperty("--rx");
      card.style.removeProperty("--ry");
    };
    document.addEventListener("pointerout", (e) => {
      const t = e.target;
      const card = t && t.closest ? t.closest(".file-card") : null;
      if (!card) return;
      const to = e.relatedTarget;
      if (!to || !(to.closest && to.closest(".file-card") === card)) {
        resetCard(card);
        if (tiltCard === card) tiltCard = null;
      }
    }, { passive: true });

    // the project grid is re-rendered by JS: pick the cards up again
    document.addEventListener("click", (e) => {
      if (e.target.closest && e.target.closest(".filter, #langBtn")) setTimeout(collectTargets, 60);
    });
    window.addEventListener("hashchange", () => setTimeout(collectTargets, 60));

    // enable / disable with the pointer type and the reduced-motion setting
    function sync() {
      const on = active();
      root.classList.toggle("has-motion", on);
      if (!on) {
        shown = false;
        if (spot) spot.style.opacity = "0";
        targets.forEach(({ el }) => { el.style.removeProperty("--px"); el.style.removeProperty("--py"); });
        document.querySelectorAll(".file-card").forEach(resetCard);
      }
    }
    if (mqFine.addEventListener) { mqFine.addEventListener("change", sync); mqReduce.addEventListener("change", sync); }
    sync();
  }

  /* ---------- Home: game preview card when the mouse is on "The AGORA" link ---------- */
  function initGamePreview() {
    if (document.body.dataset.page !== "home") return;
    const mqFine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const card = document.createElement("div");
    card.className = "agora-preview";
    card.setAttribute("aria-hidden", "true");
    card.innerHTML = '<img src="images/agora-game.png" alt="" width="957" height="766"><span class="ap-cap">The AGORA · play the game ↗</span>';
    document.body.appendChild(card);
    const SEL = 'a[href*="The-AGORA"]';
    let current = null;
    function show(link) {
      if (!mqFine.matches || current === link) return;
      current = link;
      const r = link.getBoundingClientRect();
      const w = card.offsetWidth || 300;
      const left = Math.min(Math.max(12, r.left + r.width / 2 - w / 2), window.innerWidth - w - 12);
      const top = r.top - card.offsetHeight - 12;
      card.style.left = left + "px";
      card.style.top = (top < 12 ? r.bottom + 12 : top) + "px";
      card.classList.add("show");
    }
    function hide() {
      current = null;
      card.classList.remove("show");
    }
    document.addEventListener("pointerover", (e) => {
      const link = e.target.closest ? e.target.closest(SEL) : null;
      if (link) show(link);
    }, { passive: true });
    document.addEventListener("pointerout", (e) => {
      const link = e.target.closest ? e.target.closest(SEL) : null;
      if (!link) return;
      const to = e.relatedTarget;
      if (!to || !(to.closest && to.closest(SEL) === link)) hide();
    }, { passive: true });
    window.addEventListener("scroll", hide, { passive: true });
    window.addEventListener("resize", hide);
  }

  /* ---------- Tabs: purple line that slides under the hovered / current tab ---------- */
  function initTabIndicator() {
    const bar = document.querySelector(".tabs");
    if (!bar) return;
    const ind = document.createElement("span");
    ind.className = "tab-indicator";
    ind.setAttribute("aria-hidden", "true");
    bar.appendChild(ind);
    const activeTab = bar.querySelector(".tab.active");

    function moveTo(tab, instant) {
      if (!tab) return;
      if (instant) ind.style.transition = "none";
      ind.style.width = tab.offsetWidth + "px";
      ind.style.transform = "translateX(" + tab.offsetLeft + "px)";
      ind.classList.add("show");
      if (instant) requestAnimationFrame(() => { ind.style.transition = ""; });
    }
    bar.addEventListener("pointerover", (e) => {
      const tab = e.target.closest && e.target.closest(".tab");
      if (tab) moveTo(tab);
    });
    bar.addEventListener("pointerleave", () => moveTo(activeTab));
    const sync = () => moveTo(activeTab, true);
    window.addEventListener("resize", sync);
    window.addEventListener("load", sync);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(sync).catch(() => {});
    sync();
  }

  /* ---------- Start ---------- */
  function start() {
    captureStatic();
    initLang();
    applyLang();
    if (document.getElementById("role")) initRole();
    if (document.body.dataset.page === "projects") initProjects();
    initTransitions();
    initTabIndicator();
    initMotion();
    initGamePreview();

    // On small screens the tabs scroll sideways: keep the active tab in view
    const tabsBar = document.querySelector(".tabs");
    const activeTab = document.querySelector(".tab.active");
    if (tabsBar && activeTab && tabsBar.scrollWidth > tabsBar.clientWidth + 4) {
      tabsBar.scrollLeft = activeTab.offsetLeft - (tabsBar.clientWidth - activeTab.offsetWidth) / 2;
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
