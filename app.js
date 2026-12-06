/* Mahoni's Space — language switching, navigation, small UI effects */

(function () {
  "use strict";

  const STORAGE_KEY = "mahoni-lang";
  const DEFAULT_LANG = "kk";
  const SUPPORTED_LANGS = ["kk", "ru", "en"];

  const langButtons = document.querySelectorAll(".lang-btn");
  const menuToggle = document.getElementById("menu-toggle");
  const siteNav = document.getElementById("site-nav");
  const footerYear = document.getElementById("footer-year");
  const metaDescription = document.getElementById("meta-description");
  const subjectList = document.getElementById("subject-list");

  const SUBJECT_KEYS = [
    "subjectProgramming",
    "subjectDatabases",
    "subjectLinearAlgebra",
    "subjectStatistics",
    "subjectAlgorithms",
    "subjectOop",
    "subjectWeb",
    "subjectCalculus",
    "subjectItAudit",
    "subjectNetworks",
    "subjectCybersecurity",
  ];

  /* ---------- Subjects (built once, text updated per language) ---------- */

  SUBJECT_KEYS.forEach((key) => {
    const li = document.createElement("li");
    li.setAttribute("data-i18n", key);
    subjectList.appendChild(li);
  });

  /* ---------- Storage with graceful fallback ---------- */

  function readStoredLang() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (err) {
      return null;
    }
  }

  function storeLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (err) {
      /* storage unavailable — keep language for this visit only */
    }
  }

  /* ---------- Apply a language to the whole page ---------- */

  function applyLang(lang) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS[DEFAULT_LANG];
    lang = TRANSLATIONS[lang] ? lang : DEFAULT_LANG;

    document.documentElement.lang = lang;
    document.title = dict.heroTitle + " — " + dict.brand;
    metaDescription.setAttribute("content", dict.metaDescription);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = dict[el.getAttribute("data-i18n")];
      if (typeof value === "string") {
        el.textContent = value; // text-only insertion, no HTML injection
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      el.setAttribute("alt", dict[el.getAttribute("data-i18n-alt")]);
    });

    langButtons.forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function initLanguage() {
    const stored = readStoredLang();
    const initial = SUPPORTED_LANGS.includes(stored) ? stored : DEFAULT_LANG;
    applyLang(initial);
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      storeLang(lang);
      applyLang(lang);
    });
  });

  /* ---------- Mobile menu ---------- */

  function closeMenu() {
    siteNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
      closeMenu();
      menuToggle.focus();
    }
  });

  /* ---------- Scroll reveal (respects reduced motion via CSS) ---------- */

  const revealTargets = document.querySelectorAll(".section, .hero-actions");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealTargets.forEach((el) => {
      el.classList.add("reveal");
      observer.observe(el);
    });
  }

  /* ---------- Footer year ---------- */

  footerYear.textContent = String(new Date().getFullYear());

  /* ---------- Init ---------- */

  initLanguage();
})();

/* Sakura tree and falling petals in the hero. Original code, no libraries. */
(function () {
  "use strict";
  const hero = document.querySelector(".hero");
  const canvas = document.getElementById("sakura");
  const ctx = canvas && canvas.getContext("2d");
  if (!ctx) return;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const tree = document.createElement("canvas");
  let w = 0, h = 0, petals = [], visible = true, frame = 0, seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const PINKS = ["#ffd1dc", "#ffb7c9", "#ff9fba", "#fff0f4"];

  function petalShape(c, x, y, r, angle, color) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.fillStyle = color;
    c.beginPath();
    c.moveTo(0, r);
    c.bezierCurveTo(-r * 1.2, 0, -r * 0.6, -r, 0, -r * 0.5);
    c.bezierCurveTo(r * 0.6, -r, r * 1.2, 0, 0, r);
    c.fill();
    c.restore();
  }

  function flower(c, x, y, r, angle, color) {
    for (let i = 0; i < 5; i++) {
      const a = angle + (i * Math.PI * 2) / 5;
      petalShape(c, x - Math.sin(a) * r * 0.8, y + Math.cos(a) * r * 0.8, r * 0.85, a + Math.PI, color);
    }
    c.fillStyle = "#d9577f";
    c.beginPath();
    c.arc(x, y, r * 0.25, 0, 6.3);
    c.fill();
  }

  function cloud(c, x, y, size) {
    for (let i = 0; i < 45; i++) {
      const cx = x + (rnd() - 0.5) * size * 2.2;
      const cy = y + (rnd() - 0.5) * size * 0.7;
      const r = size * (0.15 + rnd() * 0.3);
      const g = c.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, "rgba(255,248,255,0.5)");
      g.addColorStop(1, "rgba(255,248,255,0)");
      c.fillStyle = g;
      c.fillRect(cx - r, cy - r, r * 2, r * 2);
    }
  }

  /* One branch: a curve from the right edge, with blossom clusters along it */
  function branch(c, p0, p1, p2, width, unit) {
    const at = (t, i) => (1 - t) * (1 - t) * p0[i] + 2 * (1 - t) * t * p1[i] + t * t * p2[i];
    c.strokeStyle = "#4a2c30";
    c.lineCap = "round";
    for (let i = 0; i < 20; i++) {
      c.lineWidth = Math.max(1.5, width * (1 - i / 21));
      c.beginPath();
      c.moveTo(at(i / 20, 0), at(i / 20, 1));
      c.lineTo(at((i + 1) / 20, 0), at((i + 1) / 20, 1));
      c.stroke();
    }
    for (let k = 1; k <= 14; k++) {
      const x = at(k / 14, 0) + (rnd() - 0.5) * unit * 3;
      const y = at(k / 14, 1) + (rnd() - 0.3) * unit * 4;
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(at(k / 14, 0), at(k / 14, 1));
      c.lineTo(x, y);
      c.stroke();
      for (let j = 0; j < 16; j++) {
        flower(c, x + (rnd() - 0.5) * unit * 4, y + (rnd() - 0.5) * unit * 3,
          unit * (0.35 + rnd() * 0.35), rnd() * 6.3, PINKS[Math.floor(rnd() * 4)]);
      }
    }
  }

  function scene(c) {
    const sky = c.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#6c9be6");
    sky.addColorStop(1, "#87CEFA");
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);
    const size = Math.min(w * 0.16, 190);
    cloud(c, w * 0.08, h * 0.62, size);
    cloud(c, w * 0.18, h * 0.88, size * 1.2);
    cloud(c, w * 0.82, h * 0.82, size);
    const small = w < 700;
    const bw = small ? w * 0.85 : w * 0.46;
    const bh = small ? 190 : h * 0.8;
    const unit = small ? 11 : Math.max(11, Math.min(18, w / 85));
    const x = w + 10;
    branch(c, [x, bh * 0.2], [x - bw * 0.4, 0], [x - bw * 0.75, bh * 0.1], unit, unit);
    branch(c, [x, bh * 0.3], [x - bw * 0.5, bh * 0.35], [x - bw, bh * 0.55], unit * 1.2, unit);
    branch(c, [x, bh * 0.55], [x - bw * 0.3, bh * 0.6], [x - bw * 0.55, bh * 0.85], unit, unit);
    if (!small) branch(c, [x, bh * 0.7], [x - bw * 0.05, bh * 0.85], [x - bw * 0.2, bh * 1.1], unit * 0.7, unit);
  }

  function newPetal(anywhere) {
    return {
      x: Math.random() * w, y: anywhere ? Math.random() * h : -10,
      r: 4 + Math.random() * 4, bloom: Math.random() < 0.1, a: Math.random() * 6.3,
      vx: 0, vy: 0, fall: 0.4 + Math.random() * 0.8,
      color: PINKS[Math.floor(Math.random() * 3)],
    };
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = hero.clientWidth;
    h = hero.clientHeight;
    [canvas, tree].forEach((el) => { el.width = w * dpr; el.height = h * dpr; });
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const t = tree.getContext("2d");
    t.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed = 7;
    scene(t);
    petals = Array.from({ length: w < 700 ? 35 : 75 }, () => newPetal(true));
    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(tree, 0, 0, w, h);
    petals.forEach((p) =>
      p.bloom ? flower(ctx, p.x, p.y, p.r * 1.8, p.a, p.color) : petalShape(ctx, p.x, p.y, p.r * 1.3, p.a, p.color));
  }

  function tick() {
    frame = 0;
    petals.forEach((p, i) => {
      p.vx *= 0.95;
      p.vy *= 0.95;
      p.x += p.vx + Math.sin(p.y / 40 + i) * 0.6;
      p.y += p.vy + p.fall;
      p.a += 0.01 + Math.abs(p.vx) * 0.03;
      if (p.y > h + 10 || p.x < -20 || p.x > w + 20) petals[i] = newPetal(false);
    });
    draw();
    start();
  }

  function start() {
    if (!still && visible && !frame) frame = requestAnimationFrame(tick);
  }

  /* Tap, click or move: petals fly away from the pointer */
  function push(event, power, radius) {
    if (still) return;
    const box = canvas.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    petals.forEach((p) => {
      const d = Math.hypot(p.x - x, p.y - y) || 1;
      if (d < radius) {
        const f = (1 - d / radius) * power;
        p.vx += ((p.x - x) / d) * f;
        p.vy += ((p.y - y) / d) * f;
      }
    });
  }

  hero.addEventListener("pointerdown", (e) => push(e, 14, 180));
  hero.addEventListener("pointermove", (e) => push(e, 0.8, 80));
  let lastWidth = 0;
  window.addEventListener("resize", () => {
    if (hero.clientWidth !== lastWidth) { lastWidth = hero.clientWidth; resize(); }
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((e) => { visible = e[0].isIntersecting; start(); }).observe(hero);
  }
  /* Hero height changes with the language, so redraw after switching */
  document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", resize));
  lastWidth = hero.clientWidth;
  resize();
  start();
})();
