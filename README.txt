CSI VIT Chennai — interactive multi-page website base

Separate pages: index.html, about.html, events.html, team.html, projects.html, gallery.html, contact.html.

The original Home, About and Events pages are retained. New Team, Projects, Gallery and Contact pages use the same shared visual system, navigation, footer and motion assets.

New page assets: assets/css/content-pages.css and assets/js/content-pages.js.

IMPORTANT: Team identities, project details, gallery photographs and official contact destinations are intentionally placeholders until CSI provides approved content. The contact form is a front-end prototype and does not send messages.

Upload the entire folder with assets intact to GitHub Pages.

Home page restoration: index.html uses the original polished hero composition (liquid background, CSI emblem with orbit rings, original headline/actions/footer). Navigation includes all seven pages.

ENHANCEMENT LAYER (added): assets/css/enhance.css + assets/js/enhance.js on every page.
- Scroll progress bar, soft pointer spotlight, subtle magnetic buttons
- Ctrl/Cmd+K (or "/") quick-navigation palette; press G then H/A/T/E/P/G/C to jump pages
- Skip-to-content link and visible keyboard focus rings
- Hover prefetch of internal pages, SEO/Open Graph meta tags on every page
- Count-up animation for any element like <span data-count="120" data-suffix="+">0</span>
- 404.html for GitHub Pages
Everything respects prefers-reduced-motion.

HOME PAGE (updated): index.html now uses the approved artifact design (assets/css/index.css, assets/img/csi-logo.webp). The old liquid-canvas hero (assets/js/home.js) is no longer used by index.html.
