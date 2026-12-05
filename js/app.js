/* =========================
   APP WIRING
   Sketchbook interactions and content rendering
========================= */

// ACCA paper chips inside the expandable "formal bit" card
function renderAccaPapers() {
  const list = document.getElementById("accaList");
  if (!list || typeof ACCA_PAPERS === "undefined") return;

  const fragment = document.createDocumentFragment();

  ACCA_PAPERS.forEach((paper) => {
    const chip = document.createElement("span");
    chip.className = "paper-chip";
    chip.title = `${paper.title} — ${paper.level}`;

    const code = document.createElement("b");
    code.textContent = paper.code;
    chip.appendChild(code);
    chip.appendChild(document.createTextNode(` ${paper.title}`));

    fragment.appendChild(chip);
  });

  list.appendChild(fragment);
}

// Case note modal
let lastFocusedElement = null;

function openProjectModal(index) {
  const project = PROJECTS[index];
  const modal = document.getElementById("projectModal");
  if (!project || !modal) return;

  lastFocusedElement = document.activeElement;

  document.getElementById("modalTag").textContent = project.tag;
  document.getElementById("modalTitle").textContent = project.title;
  document.getElementById("modalDesc").textContent = project.desc;
  document.getElementById("modalOutcome").textContent = project.outcome;

  const chartEl = document.getElementById("modalChart");
  chartEl.innerHTML = project.metrics.map((metric) => `
    <div class="chart-row">
      <span>${metric.label}</span>
      <div class="chart-track"><div class="chart-bar" style="width:${metric.width}"></div></div>
      <span class="chart-value">${metric.val}</span>
    </div>
  `).join("");

  modal.classList.add("open");
  document.body.style.overflow = "hidden";
  document.getElementById("modalClose").focus();
}

function closeProjectModal() {
  const modal = document.getElementById("projectModal");
  if (!modal || !modal.classList.contains("open")) return;

  modal.classList.remove("open");
  document.body.style.overflow = "";

  if (lastFocusedElement) {
    lastFocusedElement.focus();
    lastFocusedElement = null;
  }
}

function initProjectModal() {
  const modal = document.getElementById("projectModal");
  if (!modal) return;

  document.querySelectorAll("[data-project-index]").forEach((card) => {
    const open = () => openProjectModal(Number(card.dataset.projectIndex));
    card.addEventListener("click", open);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });
  });

  const closeBtn = document.getElementById("modalClose");
  if (closeBtn) closeBtn.addEventListener("click", closeProjectModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeProjectModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeProjectModal();
  });
}

// Theme toggle (persisted in localStorage)
function initThemeToggle() {
  const htmlEl = document.documentElement;
  const toggle = document.getElementById("themeToggle");
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const themeColors = { light: "#eef2ea", dark: "#0f1715" };
  if (!toggle) return;

  const applyTheme = (theme) => {
    htmlEl.setAttribute("data-theme", theme);
    if (themeMeta) themeMeta.setAttribute("content", themeColors[theme]);
  };

  const syncButton = () => {
    const isDark = htmlEl.getAttribute("data-theme") === "dark";
    toggle.setAttribute("aria-pressed", String(isDark));
    toggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
  };

  toggle.addEventListener("click", () => {
    const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem("theme-pref", next);
    } catch {
      // Theme still works for this session if storage is unavailable.
    }
    syncButton();
  });

  try {
    const savedTheme = localStorage.getItem("theme-pref");
    if (savedTheme === "light" || savedTheme === "dark") applyTheme(savedTheme);
  } catch {
    // Keep the default theme if storage is unavailable.
  }

  syncButton();
}

// Mobile navigation menu
function initMobileMenu() {
  const navLinks = document.getElementById("navLinks");
  const menuBtn = document.getElementById("menuBtn");
  if (!navLinks || !menuBtn) return;

  const setMenu = (open) => {
    navLinks.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };

  menuBtn.addEventListener("click", () => {
    setMenu(!navLinks.classList.contains("open"));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("click", (event) => {
    if (navLinks.classList.contains("open") &&
        !navLinks.contains(event.target) &&
        !menuBtn.contains(event.target)) {
      setMenu(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 820) setMenu(false);
  });
}

// Contact details and copy-to-clipboard
function initContact() {
  const emailLink = document.getElementById("contactEmailLink");
  const emailText = document.getElementById("contactEmailText");
  const phoneLink = document.getElementById("contactPhoneLink");
  const phoneText = document.getElementById("contactPhoneText");
  const locationText = document.getElementById("contactLocation");

  if (typeof CONTACT === "undefined") return;

  if (emailLink) emailLink.href = `mailto:${CONTACT.email}`;
  if (emailText) emailText.textContent = CONTACT.email;

  if (phoneLink) {
    const dialablePhone = CONTACT.phone.replace(/[^\d+]/g, "");
    phoneLink.href = `tel:${dialablePhone}`;
  }
  if (phoneText) phoneText.textContent = CONTACT.phone;
  if (locationText) locationText.textContent = CONTACT.location;

  const copyBtn = document.getElementById("copyEmailBtn");
  if (!copyBtn) return;

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      showToast("Email address copied.");
    } catch {
      showToast(CONTACT.email);
    }
  });
}

function initFooter() {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}

function initPageLoader() {
  const loader = document.getElementById("pageLoader");
  if (!loader) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const startedAt = Date.now();
  let finished = false;

  const finish = () => {
    if (finished) return;
    finished = true;

    const revealSite = () => {
      if (reduceMotion) {
        loader.remove();
        document.body.classList.remove("page-loading");
        document.body.removeAttribute("aria-busy");
        return;
      }

      const coverOpenDelay = Math.max(0, 1400 - (Date.now() - startedAt));
      window.setTimeout(() => {
        loader.classList.add("is-entering");

        window.setTimeout(() => {
          loader.classList.add("is-leaving");
          document.body.classList.remove("page-loading");

          window.setTimeout(() => {
            loader.remove();
            document.body.removeAttribute("aria-busy");
          }, 800);
        }, 850);
      }, coverOpenDelay);
    };

    const paintReady = () => new Promise((resolve) => {
      window.requestAnimationFrame(() => window.requestAnimationFrame(resolve));
    });

    const fontsReady = document.fonts
      ? Promise.race([
        document.fonts.ready.catch((error) => {
          console.warn("Page font readiness check failed; continuing with fallback fonts.", error);
        }),
        new Promise((resolve) => window.setTimeout(resolve, 1500))
      ])
      : Promise.resolve();
    fontsReady.then(paintReady).then(revealSite);
  };

  document.body.setAttribute("aria-busy", "true");

  if (document.readyState === "complete") {
    finish();
  } else {
    window.addEventListener("load", finish, { once: true });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initPageLoader();
  initScrollProgress();
  initRevealObserver();

  renderAccaPapers();
  initProjectModal();
  initThemeToggle();
  initMobileMenu();
  initContact();
  initFooter();
});
