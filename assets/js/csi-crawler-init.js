/* CSI WebCrawler integration — persistent across the separate CSI HTML pages.
   Original crawler by Adityaraj Gupta, used with the author's permission.
*/
(() => {
  "use strict";

  const STORAGE_KEY = "csi-webcrawler-session-v1";
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

  const readSavedPosition = () => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const saved = JSON.parse(raw);
      if (!saved || !Number.isFinite(saved.screenX) || !Number.isFinite(saved.screenY)) return null;
      return saved;
    } catch (_) { return null; }
  };

  const startCrawler = () => {
    if (typeof window.WebCrawler !== "function" || window.__csiCrawler) return;

    // Keep the crawler away from controls, branding and important interactive areas.
    document.querySelectorAll([
      "header", "nav", "footer", "button", "a", "input", "textarea", "select",
      "form", "[role='dialog']", "[data-crawler-ignore]",
      ".hero-visual", ".hero-art", ".hero-actions", ".contact-orbit",
      ".contact-form-panel", ".csi-lightbox", ".gallery-lightbox"
    ].join(",")).forEach((el) => el.setAttribute("data-crawler-ignore", ""));

    const isSmall = window.matchMedia("(max-width: 680px)").matches;
    const crawler = new window.WebCrawler({
      mode: "autonomous",
      accent: "cyan",
      speed: isSmall ? 1.04 : 1.44,
      scan: isSmall ? 0.48 : 0.72,
      trail: isSmall ? 24 : 42,
      inset: { top: 104, bottom: 64 },
      respectReducedMotion: true
    });

    const saved = readSavedPosition();
    if (saved) {
      // Coordinates are stored relative to the viewport, then mapped into the
      // new page's document space. The spider therefore resumes where it was seen.
      crawler.x = clamp(saved.screenX + window.scrollX, 42, document.documentElement.clientWidth - 42);
      crawler.y = Math.max(80, saved.screenY + window.scrollY);
      crawler.h = Number.isFinite(saved.heading) ? saved.heading : 0;
      crawler.v = 0;
      crawler.state = "WALK";
      crawler.tg = null;
      crawler.ba = 0;
      crawler.tuck = 1;
      crawler.tuckT = 1;
      crawler.gx = crawler.x + Math.cos(crawler.h) * 120;
      crawler.gy = crawler.y + Math.sin(crawler.h) * 120;
    } else {
      // First-ever entrance in this tab: emerge from the top-right edge.
      crawler.x = Math.max(48, window.innerWidth - 58);
      crawler.y = window.scrollY + 126;
      crawler.h = Math.PI * 0.72;
      crawler.v = 0;
      crawler.state = "WALK";
      crawler.tg = null;
      crawler.ba = 0;
      crawler.tuck = 0.08;
      crawler.tuckT = 1;
      crawler.gx = crawler.x - 112;
      crawler.gy = crawler.y + 92;
    }

    crawler._kin();
    crawler._snap();
    window.__csiCrawler = crawler;

    // Save on navigation/refresh. sessionStorage is scoped to this tab, so the
    // position follows the visitor through the CSI pages without leaking across tabs.
    const savePosition = () => {
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify({
          screenX: crawler.x - window.scrollX,
          screenY: crawler.y - window.scrollY,
          heading: crawler.h,
          savedAt: Date.now()
        }));
      } catch (_) { /* Storage can be unavailable in private/restricted contexts. */ }
    };
    window.addEventListener("pagehide", savePosition);
    window.addEventListener("beforeunload", savePosition);

    crawler.start();
  };

  const load = () => {
    if (typeof window.WebCrawler === "function") startCrawler();
    else window.addEventListener("csi-crawler-ready", startCrawler, { once: true });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", load, { once: true });
  } else {
    load();
  }
})();
