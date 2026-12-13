# CSI VIT Chennai — Official Student Chapter Website

A responsive, multi-page website for the Computer Society of India (CSI), VIT Chennai Student Chapter. The project is built with plain HTML, CSS and JavaScript and is structured for static hosting (including GitHub Pages).

---

## 1. Pages

The site contains seven separate HTML pages:

| File | Purpose |
|---|---|
| `index.html` | Home page and chapter introduction |
| `about.html` | About CSI VIT Chennai |
| `team.html` | Team roster and member portraits |
| `events.html` | Events information |
| `projects.html` | Featured project and upcoming-work teaser |
| `gallery.html` | CSI ORIGIN 2026 photo gallery |
| `contact.html` | Official contact channels and contact form |

`404.html` provides a custom not-found page for static hosting.

The pages share the same navigation, visual language, footer and enhancement scripts while remaining separate HTML documents.

---

## 2. Technology

- HTML5 for page structure
- CSS3 for layout, responsive styling, visual effects and animation
- Vanilla JavaScript for page interactions and enhancements
- Google Fonts: Inter, Space Grotesk and JetBrains Mono
- WebCrawler Spider animation, loaded from jsDelivr
- FormSubmit AJAX endpoint for contact-form delivery

There is no build step, package manager or framework required for the website itself.

---

## 3. Project structure

```text
csi-vit-chennai-home-expanded/
├── index.html
├── about.html
├── team.html
├── events.html
├── projects.html
├── gallery.html
├── contact.html
├── 404.html
├── README.md
└── assets/
    ├── css/
    │   ├── index.css
    │   ├── home.css
    │   ├── header.css
    │   ├── content-pages.css
    │   ├── motion.css
    │   ├── enhance.css
    │   └── liquid.css
    ├── js/
    │   ├── home.js
    │   ├── about.js
    │   ├── content-pages.js
    │   ├── motion.js
    │   ├── enhance.js
    │   ├── liquid.js
    │   ├── contact-form.js
    │   └── csi-crawler-init.js
    └── img/
        ├── csi-logo.webp
        ├── team/
        └── origin-2026/
```

Keep the `assets` directory and its relative paths intact when moving or deploying the site.

---

## 4. Run locally

Because the pages load shared scripts and assets, use a local HTTP server rather than opening individual HTML files with `file://`.

### Option A — Python

Open a terminal in the project folder and run:

```bash
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

### Option B — Visual Studio Code

1. Open the project folder in Visual Studio Code.
2. Install the **Live Server** extension if it is not already installed.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

---

## 5. Deploy to GitHub Pages

1. Create or open the GitHub repository for the website.
2. Upload the contents of `csi-vit-chennai-home-expanded/` to the repository root (so `index.html` is at the root).
3. Open **Settings → Pages** in the repository.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the deployment branch (commonly `main`) and folder (`/ root`).
6. Save and wait for GitHub Pages to publish the site.

Use the published URL to test all navigation links, images, the crawler and the contact form.

---

## 6. Current page content

### Home
The Home page uses the approved CSI hero composition and shared navigation. It includes the site enhancement layer and the chapter branding.

### About
The About page introduces the CSI VIT Chennai Student Chapter.

### Team
The Team page lists the supplied roles and member portraits:

- **Co-Secretary:** Jairam
- **Co-Treasurer:** Abhinesh
- **Social Media Lead:** Niranjana
- **Design Leads:** Harigugan, Rohit Kumar and Nithyashree
- **Management Leads:** Rahul, Suyash and Sudeep
- **Technical Leads:** Syed, Yeshwanth and Adityaraj Gupta

**Portrait note:** A portrait for Yeshwanth was not included in the supplied image set. The page therefore shows a clearly marked temporary initials placeholder for him. Replace it when his approved portrait is available.

### Events
The Events page contains the chapter's event information.

### Projects
The Projects page features **ARC-01 — The Lantern Archive**, described as a deliberately unfinished learning-resource website and a candidate release for the CSI VIT Chennai Technical Recruitment Project Challenge.

The project details supplied for the page:
- **Focus:** Audit, repair and contribute
- **Stack:** React, TypeScript and Vite
- **Focus areas:** Debugging, accessibility, testing and code quality
- **Data/services:** Local content only; no account, database or external API
- **Repository:** https://github.com/CSI-VITC/arc-01
- **CI workflow:** https://github.com/CSI-VITC/arc-01/actions/workflows/ci.yml

A second card reads **“More projects cooking.”** to indicate that more work will be added later.

### Gallery
The Gallery page contains a single curated gallery of 12 supplied CSI ORIGIN 2026 photographs. The images open in a larger lightbox view. Two images with prominent GPS-camera overlays were excluded from the displayed selection.

### Contact
Official contact details:
- **Email:** csi.vitc@gmail.com
- **LinkedIn:** https://www.linkedin.com/company/csi-student-chapter-vitc/posts/?feedView=all
- **Instagram:** https://www.instagram.com/csi.vitc/

The Contact page includes a FormSubmit-powered form. See the setup notes below before relying on it for live enquiries.

---

## 7. Contact form setup and testing

The form submits using FormSubmit's AJAX endpoint:

```text
https://formsubmit.co/ajax/csi.vitc@gmail.com
```

### First-time activation

1. Deploy the website or run it from a local HTTP server.
2. Submit a genuine test message using the Contact page.
3. Check the inbox for `csi.vitc@gmail.com` (and its spam folder) for FormSubmit's activation email.
4. Open the activation email and confirm the recipient address.
5. Submit another test message and verify that it arrives.

The recipient activation is required before FormSubmit can deliver messages to this address. The form requires an internet connection and will not send when the HTML file is opened directly with `file://`.

The form includes browser-side required-field and email validation, a hidden honeypot field and FormSubmit's default CAPTCHA/spam protection. The JavaScript displays sending, success and failure states. A success response from the service should still be followed by an inbox check during launch testing.

**Important:** The website code is integrated with FormSubmit, but delivery should be considered unverified until the recipient completes activation and a live test email is received.

---

## 8. WebCrawler Spider

The site integrates the WebCrawler Spider project:

- **Source repository:** https://github.com/Adityaraj-Gupta-JI/webcrawler-spider
- **CDN bundle:** https://cdn.jsdelivr.net/gh/Adityaraj-Gupta-JI/webcrawler-spider@main/webcrawler/webcrawler.bundle.js
- **CSI configuration:** `assets/js/csi-crawler-init.js`

The integration is configured for autonomous movement with a restrained cyan accent, reduced scan intensity and reduced-motion support. It is instructed to avoid navigation, form controls, buttons, branding and lightbox areas.

The spider's position and heading are stored in `sessionStorage` so it can resume its position when navigating between the separate HTML pages in the same browser tab, rather than replaying its corner entrance on every page. A new tab has its own session.

The original bundle is loaded from jsDelivr, so an internet connection is required for the crawler animation. If the CDN is unavailable, the rest of the website should remain usable.

The integration is included with the project owner's confirmation that permission to use the crawler code was granted by its author. Retain appropriate attribution if redistributing the integration.

---

## 9. Shared enhancements and accessibility

The shared enhancement scripts provide features such as:
- Keyboard-friendly navigation and visible focus styles
- Skip-to-content links
- Quick navigation shortcuts
- Subtle pointer and hover effects
- Internal-page link prefetching
- Scroll and entrance motion effects
- Reduced-motion handling

Some animation and external-font features require an internet connection. Core page content and local images are stored in this project.

---

## 10. Before launch checklist

- [ ] Upload the complete folder with the `assets/` directory intact.
- [ ] Confirm all seven navigation links work on the deployed domain.
- [ ] Check the site on desktop and mobile screen sizes.
- [ ] Confirm the CSI logo, team portraits and gallery images load.
- [ ] Add Yeshwanth's approved portrait when available.
- [ ] Complete FormSubmit recipient activation.
- [ ] Send a live test enquiry and verify receipt at `csi.vitc@gmail.com`.
- [ ] Confirm the WebCrawler CDN loads on the deployed domain.
- [ ] Check the custom `404.html` page.
- [ ] Review the deployed pages for any final content or spelling updates.

---

## 11. Maintenance

- Keep page-specific content in its corresponding HTML file.
- Keep shared styles in `assets/css/` and shared interactions in `assets/js/`.
- Store new approved team portraits in `assets/img/team/`.
- Store new event photographs in the relevant folder under `assets/img/`.
- Use relative paths for local assets so the site works from a GitHub Pages project subpath.
- Test the deployed site after changing navigation, form settings or external script URLs.

---

**CSI VIT Chennai Student Chapter**  
*Learn · Build · Collaborate*
