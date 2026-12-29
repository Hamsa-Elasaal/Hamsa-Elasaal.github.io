/* Hamsa Elassal portfolio — interactions */
(function () {
  "use strict";

  /* ---------- Language (English / Arabic) ---------- */
  var LANG_KEY = "hamsa_lang";
  var langToggle = document.getElementById("langToggle");
  var i18nEls = Array.prototype.slice.call(document.querySelectorAll("[data-ar]"));
  var placeholderEls = Array.prototype.slice.call(document.querySelectorAll("[data-ar-placeholder]"));

  /* Save the English text once, before any switch */
  i18nEls.forEach(function (el) { el.setAttribute("data-en", el.textContent); });
  placeholderEls.forEach(function (el) { el.setAttribute("data-en-placeholder", el.getAttribute("placeholder") || ""); });

  function applyLang(lang) {
    var isAr = lang === "ar";
    document.documentElement.lang = isAr ? "ar" : "en";
    document.documentElement.dir = isAr ? "rtl" : "ltr";
    i18nEls.forEach(function (el) {
      el.textContent = isAr ? el.getAttribute("data-ar") : el.getAttribute("data-en");
    });
    placeholderEls.forEach(function (el) {
      el.setAttribute("placeholder", isAr ? el.getAttribute("data-ar-placeholder") : el.getAttribute("data-en-placeholder"));
    });
    if (langToggle) {
      langToggle.querySelectorAll(".lang-opt").forEach(function (opt) {
        opt.classList.toggle("active", opt.getAttribute("data-lang") === lang);
      });
    }
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
  }

  var savedLang = "en";
  try { savedLang = localStorage.getItem(LANG_KEY) === "ar" ? "ar" : "en"; } catch (e) {}
  applyLang(savedLang);

  if (langToggle) {
    langToggle.addEventListener("click", function () {
      var next = document.documentElement.lang === "ar" ? "en" : "ar";
      applyLang(next);
      /* keep the open FAQ panel at the right height after the text changes */
      var openFaq = document.querySelector(".faq-item.open .faq-a");
      if (openFaq) openFaq.style.maxHeight = openFaq.scrollHeight + "px";
    });
  }

  /* ---------- Mobile menu ---------- */
  var toggle = document.getElementById("menuToggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- In-page navigation (Home, brand link, section links) ---------- */
  /* The header is fixed, so it can never be the scroll target: Home scrolls the
     document itself back to the top. Handling the click here also means a second
     click on the same hash still scrolls, which native anchor jumps ignore. */
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var scrollBehavior = reduceMotion ? "auto" : "smooth";

  document.addEventListener("click", function (e) {
    var link = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!link) return;
    var hash = link.getAttribute("href");
    if (!hash || hash === "#") return;
    var id = hash.slice(1);
    var target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: scrollBehavior });
    } else {
      /* scrollIntoView respects the scroll-padding-top set on html, so section
         titles stay clear of the fixed header. */
      target.scrollIntoView({ behavior: scrollBehavior, block: "start" });
    }
    try { history.replaceState(null, "", hash); } catch (err) {}
  });

  /* ---------- Active nav link on scroll ---------- */
  var sections = ["top", "about", "services", "projects", "experience", "faq", "contact"]
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));

  function setActive() {
    var pos = window.scrollY + 160;
    var current = "top";
    sections.slice().sort(function (a, b) { return a.offsetTop - b.offsetTop; }).forEach(function (sec) {
      if (sec.offsetTop <= pos) current = sec.id;
    });
    navLinks.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
  }
  window.addEventListener("scroll", setActive, { passive: true });
  setActive();

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 70 + "ms";
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- Stats always match what is on the page ---------- */
  function setStat(id, value) {
    var el = document.getElementById(id);
    if (el && value > 0) el.setAttribute("data-count", String(value));
  }

  /* Projects: every card in the grid */
  setStat("statProjects", document.querySelectorAll("#projectsGrid .project-card").length);

  /* Trainings & internships: every experience card, counted once */
  var expCards = Array.prototype.slice.call(document.querySelectorAll(".exp-card"));
  var seenRoles = {};
  expCards.forEach(function (card) {
    var title = card.querySelector("h3");
    var org = card.querySelector(".exp-org");
    var key = (title ? title.textContent : "") + "|" + (org ? org.textContent : "");
    if (key.trim() !== "|") seenRoles[key.trim().toLowerCase()] = true;
  });
  setStat("statTrainings", Object.keys(seenRoles).length);

  /* Certifications: the headline certificate + the named chips + any "+N" chip */
  var certCard = document.querySelector(".cert-featured");
  if (certCard) {
    var named = 0;
    var extra = 0;
    Array.prototype.slice.call(certCard.querySelectorAll(".cert-chips span")).forEach(function (chip) {
      var more = chip.textContent.trim().match(/^\+\s*(\d+)$/);
      if (more) extra += parseInt(more[1], 10);
      else named += 1;
    });
    setStat("statCerts", (certCard.querySelector("h3") ? 1 : 0) + named + extra);
  }

  /* ---------- Stats count up ---------- */
  var counters = document.querySelectorAll(".stat-num");
  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    var start = null;
    var duration = 1400;
    function tick(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { cio.observe(c); });
  } else {
    counters.forEach(function (c) { c.textContent = c.getAttribute("data-count"); });
  }

  /* ---------- FAQ accordion ---------- */
  var faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(function (item) {
    var btn = item.querySelector(".faq-q");
    var panel = item.querySelector(".faq-a");
    if (item.classList.contains("open")) panel.style.maxHeight = panel.scrollHeight + "px";

    btn.addEventListener("click", function () {
      var isOpen = item.classList.contains("open");
      faqItems.forEach(function (other) {
        other.classList.remove("open");
        other.querySelector(".faq-q").setAttribute("aria-expanded", "false");
        other.querySelector(".faq-a").style.maxHeight = "";
      });
      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
  });

  /* ---------- Projects filter ---------- */
  var filterBar = document.getElementById("filterBar");
  var projectsGrid = document.getElementById("projectsGrid");
  if (filterBar && projectsGrid) {
    var filterChips = Array.prototype.slice.call(filterBar.querySelectorAll(".filter-chip"));
    var projectCards = Array.prototype.slice.call(projectsGrid.querySelectorAll(".project-card"));

    function applyFilter(filter) {
      projectCards.forEach(function (card) {
        var tags = " " + (card.getAttribute("data-tags") || "") + " ";
        var show = filter === "all" || tags.indexOf(" " + filter + " ") !== -1;
        if (show) card.removeAttribute("hidden");
        else card.setAttribute("hidden", "");
      });
      filterChips.forEach(function (chip) {
        var on = chip.getAttribute("data-filter") === filter;
        chip.classList.toggle("active", on);
        chip.setAttribute("aria-pressed", on ? "true" : "false");
      });
    }

    /* The type chips must partition the grid: they should add up to All. */
    var typeChips = filterChips.filter(function (chip) {
      return chip.getAttribute("data-filter") !== "all";
    });
    var chipSum = typeChips.reduce(function (n, chip) {
      var badge = chip.querySelector(".chip-count");
      return n + (parseInt(badge ? badge.textContent : "0", 10) || 0);
    }, 0);
    if (chipSum !== projectCards.length && window.console && console.warn) {
      console.warn("Filter chips add up to " + chipSum + " but the grid holds " + projectCards.length + " projects.");
    }

    var gameLink = document.querySelector(".hero-game-link");
    if (gameLink) {
      gameLink.addEventListener("click", function () { applyFilter("all"); });
    }

    filterBar.addEventListener("click", function (e) {
      var chip = e.target.closest ? e.target.closest(".filter-chip") : null;
      if (!chip) return;
      applyFilter(chip.getAttribute("data-filter"));
    });
  }

  /* ---------- Contact form (mailto) ---------- */
  var form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var name = (data.get("name") || "").toString().trim();
      var email = (data.get("email") || "").toString().trim();
      var subject = (data.get("subject") || "").toString().trim() || "Portfolio enquiry from " + name;
      var message = (data.get("message") || "").toString().trim();
      var body = message + "\n\n---\n" + name + "\n" + email;
      window.location.href = "mailto:hamsahani52@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    });
  }
})();
