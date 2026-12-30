(() => {
  "use strict";

  const LABELS = {
    sandekala: "SANDEKALA",
    discord: "Discord",
    robloxCommunity: "Roblox Community",
    tiktok: "TikTok",
    podcastRoblox: "Podcast Roblox"
  };

  /* ---------- Pesan singkat ---------- */

  const toast = document.querySelector("[data-toast]");
  let toastTimer = 0;

  function showMessage(text) {
    if (!toast) return;
    clearTimeout(toastTimer);
    toast.textContent = text;
    toastTimer = setTimeout(() => { toast.textContent = ""; }, 3000);
  }

  /* ---------- Tautan luar ---------- */

  function toHttpsUrl(value) {
    if (typeof value !== "string" || !value.trim()) return null;
    try {
      const url = new URL(value.trim());
      return url.protocol === "https:" ? url.href : null;
    } catch {
      return null;
    }
  }

  function initLinks() {
    const links = window.NUSANTARA_LINKS || {};

    document.querySelectorAll("[data-link]").forEach((el) => {
      const key = el.dataset.link;
      const href = toHttpsUrl(links[key]);

      if (href) {
        el.href = href;
        el.target = "_blank";
        el.rel = "noopener noreferrer";
        const note = document.createElement("span");
        note.className = "sr-only";
        note.textContent = " (buka di tab baru)";
        el.append(note);
        return;
      }

      // Tanpa URL, elemen tetap bisa difokus dan memberi tahu pengunjung.
      const notify = () => showMessage(`Tautan ${LABELS[key] || key} belum tersedia.`);
      el.setAttribute("role", "link");
      el.tabIndex = 0;
      el.addEventListener("click", notify);
      el.addEventListener("keydown", (event) => {
        if (event.key === "Enter") notify();
      });
    });
  }

  // Saat dibuka langsung dari folder (tanpa server), arahkan ke berkasnya.
  function initLocalPreview() {
    if (location.protocol !== "file:") return;
    document.querySelectorAll('a[href="./tentang/"], a[href="../"]').forEach((el) => {
      el.setAttribute("href", `${el.getAttribute("href")}index.html`);
    });
  }

  /* ---------- Menu ringkas ---------- */

  function initMenu() {
    const button = document.querySelector("[data-menu-button]");
    const nav = document.querySelector("[data-menu]");
    if (!button || !nav) return;

    const label = button.querySelector("[data-menu-label]");
    const desktop = window.matchMedia("(min-width: 900px)");

    const setOpen = (open) => {
      nav.classList.toggle("is-open", open);
      nav.hidden = !open && !desktop.matches;
      button.setAttribute("aria-expanded", String(open));
      if (label) label.textContent = open ? "Tutup menu" : "Buka menu";
    };
    const isOpen = () => button.getAttribute("aria-expanded") === "true";

    button.addEventListener("click", () => setOpen(!isOpen()));

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || !isOpen()) return;
      setOpen(false);
      button.focus();
    });

    document.addEventListener("click", (event) => {
      if (isOpen() && !nav.contains(event.target) && !button.contains(event.target)) setOpen(false);
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest('a[href^="#"]')) setOpen(false);
    });

    desktop.addEventListener("change", () => setOpen(false));
    setOpen(false);
  }

  /* ---------- Penanda bagian yang sedang dibaca ---------- */

  function initSectionNav() {
    const links = [...document.querySelectorAll("[data-section-link]")];
    if (!links.length || !("IntersectionObserver" in window)) return;

    const sections = links
      .map((link) => document.getElementById(link.hash.slice(1)))
      .filter(Boolean);
    const footer = document.querySelector(".footer");
    const visible = new Set();

    const update = () => {
      // Bagian terakhir pendek, jadi footer yang terlihat penuh ikut menandainya.
      const current = visible.has(footer)
        ? sections[sections.length - 1]
        : sections.find((section) => visible.has(section));
      links.forEach((link) => {
        if (current && link.hash === `#${current.id}`) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    };

    const collect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      });
      update();
    };

    const reading = new IntersectionObserver(collect, { rootMargin: "-22% 0px -74% 0px" });
    sections.forEach((section) => reading.observe(section));

    if (footer) new IntersectionObserver(collect, { threshold: .95 }).observe(footer);
  }

  /* ---------- Hemat daya: kabut berhenti saat tidak terlihat ---------- */

  function initMist() {
    const scene = document.querySelector("[data-scene]");
    if (!scene) return;

    let onScreen = true;
    const sync = () => scene.classList.toggle("is-paused", !onScreen || document.hidden);

    document.addEventListener("visibilitychange", sync);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting;
        sync();
      }).observe(scene);
    }
  }

  initLinks();
  initLocalPreview();
  initMenu();
  initSectionNav();
  initMist();
})();
