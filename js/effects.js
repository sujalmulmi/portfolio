/* =========================
   VISUAL EFFECTS
   Scroll state, reveal and toast
========================= */

// Scroll progress bar and active nav link
function initScrollProgress() {
  const progressEl = document.getElementById("scrollProgress");
  const sections = [...document.querySelectorAll("main section[id]")];
  const navItems = [...document.querySelectorAll(".nav-item")];
  const marginNotes = [...document.querySelectorAll(".sketch-notes text")];
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const notesBySection = {
    home: ["stay curious", "maybe", "hmm", "keep going"],
    business: ["check twice", "follow the why", "numbers tell stories", "look closer"],
    creative: ["make a mark", "try another line", "keep it odd", "hmm, maybe"],
    exploring: ["take the long way", "off the map", "keep wandering", "look around"],
    contact: ["leave a note", "say hello", "your turn", "over to you"]
  };

  if (!progressEl) return;

  let ticking = false;
  let notesSection = "home";

  function updateMarginNotes(section) {
    if (prefersReducedMotion || section === notesSection || !marginNotes.length) return;

    notesSection = section;
    const notes = notesBySection[section] || notesBySection.home;

    marginNotes.forEach((note, index) => {
      note.classList.remove("note-updated");
      note.textContent = notes[index];
    });

    window.requestAnimationFrame(() => {
      marginNotes.forEach((note) => note.classList.add("note-updated"));
    });
  }

  function update() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressEl.style.width = `${Math.min(progress, 100)}%`;

    let currentSection = "";
    sections.forEach((section) => {
      const top = section.getBoundingClientRect().top + scrollTop;
      if (scrollTop >= top - 150) currentSection = section.id;
    });

    navItems.forEach((link) => {
      const href = link.getAttribute("href");
      const isActive = currentSection ? href === `#${currentSection}` : href === "#top";
      link.classList.toggle("active", isActive);
    });

    updateMarginNotes(currentSection || "home");
    ticking = false;
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
}

// Reveal sections and draw their sketch icons once
function initRevealObserver() {
  const revealItems = document.querySelectorAll(".reveal");
  if (!revealItems.length) return;

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

  revealItems.forEach((el) => observer.observe(el));
}

// Toast notification
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 3000);
}
