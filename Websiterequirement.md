# Project Specification: Developer Portfolio, App Showcase & Google Play Compliance Hub

## 1. Project Overview & Brand Identity
Build a classy, elegant, high-performance, and interactive static website to serve as the official portfolio, interactive demo hub, and Google Play compliance portal for an Android app studio scaling to 20+ applications.

* **Official Google Play Developer Name:** `Pro+ Developers Lab | Trusted Apps | 100% Privacy`
  *(CRITICAL: This exact string must appear cleanly in the site footer, privacy policies, terms, and account deletion pages so Google Play automated crawlers can verify developer ownership).*
* **Primary Brand Title (UI Display):** Pro+ Developers Lab
* **Brand Pillars:** Trusted Apps • 100% Privacy • Zero-Bloat Engineering
* **Hosting Target:** Git-based free static hosting (GitHub Pages, Cloudflare Pages, or GitLab Pages). Every route must pre-render to clean, static HTML with zero backend runtime dependencies.

---

## 2. Recommended Tech Stack
* **Framework:** Astro 5.x (Static Site Generation `output: 'static'`) using **Content Collections** (Markdown/MDX + JSON/YAML frontmatter) so non-code updates manage 20+ apps effortlessly.
* **Styling:** Tailwind CSS + CSS variables for instant Light / Dark theme switching (defaulting to a refined dark/obsidian aesthetic with clean light-mode support for legal readability).
* **Interactivity & Motion:** Lightweight Alpine.js, Vanilla JS, or Preact/React Islands (`client:visible`) for interactive phone mockups, live search/filtering, and smooth micro-interactions.
* **Icons:** Lucide Icons.
* **Deployment:** Ready-to-use GitHub Actions workflow (`.github/workflows/deploy.yml`) for automatic build and deployment to GitHub Pages on `main` push.

---

## 3. Aesthetic & UX Direction ("Classy, Elegant & Interactive")
* **Visual Tone:** Minimalist precision—inspired by Linear, Raycast, and Apple's privacy microsites. Deep slate/obsidian dark mode (`#090A0F` background, `#12141D` elevated cards, subtle `1px` translucent borders) paired with crisp alabaster light mode (`#FAFAFC`).
* **Typography:** Clean geometric sans-serif (`Inter` or `Plus Jakarta Sans`) for UI, paired with `JetBrains Mono` for version tags, package IDs, SHA-256 hashes, and permission badges.
* **Interactive Elements:**
  * **Interactive Android Device Frame:** On each app page, render a sleek CSS/SVG Android phone bezel allowing users to click through interactive screenshot carousels, toggle feature hotspots, or run an embedded HTML5/iframe demo.
  * **Instant App Command Bar & Filter:** On the homepage, let visitors filter 20+ apps instantaneously by category (Productivity, Utilities, Security, Tools, Lifestyle), status (Live on Play Store, Closed Beta, Coming Soon), or search keyword with smooth layout transitions.
  * **Interactive Privacy & Permission Inspector:** Visual badges showing exact Android permissions requested by an app and *why* (e.g., `INTERNET: None (100% Offline)` or `CAMERA: Local QR scanning only, never leaves device`), reinforcing the "100% Privacy" brand promise.

---

## 4. Zero-Code "Easy Update" Architecture (Crucial Requirement)
Managing 20+ apps must require **zero edits to UI components**. Configure an Astro Content Collection at `src/content/apps/` validated by a strict Zod schema (`src/content/config.ts`).

Adding a 21st app must only require creating `src/content/apps/<app-slug>.mdx` (or `.json`) with this schema:
* `title`: App Name (as shown on Google Play)
* `slug`: URL-safe slug (e.g., `secure-notes-pro`)
* `packageName`: Android application ID (e.g., `com.propluslab.securenotes`)
* `tagline`: Short 1-line value proposition
* `category`: String enum (Utilities, Productivity, Privacy, Finance, Media, etc.)
* `status`: `"published"` | `"beta"` | `"coming-soon"`
* `version`: Current version string (e.g., `"2.4.1"`) & `minAndroid`: (e.g., `"Android 10+"`)
* `playStoreUrl`: Full Google Play Store listing URL
* `icon`: Path to high-res app icon (`/images/apps/<slug>/icon.webp`)
* `screenshots`: Array of screenshot paths + captions for the interactive phone mockup
* `interactiveDemoUrl` *(optional)*: Relative path or embed config for an interactive web preview inside the phone frame
* `privacyTier`: `"100% Offline / Zero Data"` | `"Local-First"` | `"Cloud Sync"`
* `permissions`: Array of `{ name: string, purpose: string, isOptional: boolean }`
* `dataCollected`: Array of strings (defaults to `["None — 100% local processing"]`)
* `thirdPartySdks`: Array of strings (e.g., `["None"]` or `["Google Play Billing"]`)
* `hasUserAccounts`: Boolean (controls whether the dedicated Account Deletion flow is active or displays a "No Account Created / No Personal Data Stored" declaration)
* `releaseNotes`: Array of `{ version: string, date: string, highlights: string[] }`
* `lastUpdated`: ISO Date string

Also maintain a single global configuration file `src/data/siteConfig.json` containing:
* Official Google Play Developer Name: `Pro+ Developers Lab | Trusted Apps | 100% Privacy`
* Support & Privacy Contact Email
* Play Store Developer Page URL
* Form endpoint URL (e.g., Formspree / Web3Forms free tier or `mailto:` generator fallback) for support and account deletion requests.

---

## 5. Required Pages, Routes & Google Play Compliance Specs

Google Play Console enforces strict automated crawling rules: compliance URLs must be active, publicly accessible HTTPS HTML pages (never PDFs, never behind login walls, and never requiring complex JS execution just to read policy text). Pre-render every route below as clean static HTML:

### A. Root Static Files (`public/`)
1. `/app-ads.txt`: Place a clean `public/app-ads.txt` file at the root domain (include placeholder syntax instructions so AdMob or monetization verification works out-of-the-box if ever needed).
2. `/robots.txt` & auto-generated `/sitemap-index.xml`: Ensure full crawlability for `Googlebot` and Google Play policy reviewers while keeping sensible SEO metadata.
3. `/.nojekyll`: Include in `public/` so GitHub Pages serves `_astro` assets without interference.

### B. Global Pages
1. **Home / App Showcase (`/`)**
   * Hero section highlighting **Pro+ Developers Lab**, the "100% Privacy" philosophy, live app counter (auto-calculated from collection), and CTA to Google Play Developer page.
   * Interactive search bar + category pill filters + responsive bento/card grid displaying all apps with icon, privacy badge, category, and quick links ("Demo", "Privacy", "Play Store").
   * "Our 100% Privacy Pledge" interactive visual strip explaining zero tracking, transparent permissions, and local-first architecture.
2. **Global Developer Privacy Philosophy & Master Policy (`/privacy`)**
   * Overarching studio privacy standard naming `Pro+ Developers Lab | Trusted Apps | 100% Privacy`, plus an automated directory linking directly to every individual app's dedicated privacy policy URL.
3. **Support & Contact Hub (`/support`)**
   * Searchable FAQ accordion, app selector dropdown, direct support email, and static-compatible contact form.
4. **Closed Beta / Tester Portal (`/testers` — optional toggle)**
   * Clean landing strip where early adopters can join Google Play Closed Testing tracks for upcoming apps.

### C. Dynamic Per-App Routes (Auto-generated for all 20+ apps from `src/content/apps/`)
For every app entry `<slug>`, automatically generate four static URLs ready to paste directly into Google Play Console:

1. **App Landing & Interactive Demo Page (`/apps/[slug]`)**
   * *Use in Play Console:* Store Listing -> Website URL.
   * Split hero: App icon, title, package name badge, version, "Get it on Google Play" official badge, and the **Interactive Android Phone Mockup** (swipe/click screenshots, toggle dark/light app preview, or interact with an HTML5 widget demo).
   * Feature highlights grid, Interactive Permission & Data Safety Summary card, Release Notes changelog timeline, and direct footer links to the app's Privacy Policy, Terms, and Data Deletion pages.
2. **Dedicated App Privacy Policy (`/apps/[slug]/privacy`)**
   * *Use in Play Console:* App Content -> Privacy Policy URL (and link inside Android app Settings).
   * Must render clean, print-friendly, non-editable static HTML containing:
     * Exact App Name, Package ID (`com.propluslab.*`), and exact Developer Entity (`Pro+ Developers Lab | Trusted Apps | 100% Privacy`).
     * Effective / Last Updated date.
     * Explicit breakdown of Data Accessed, Collected, Used, and Shared (auto-populated from the app's frontmatter so it stays aligned with the Google Play Data Safety form).
     * Explicit disclosure of Third-Party SDKs (or an explicit statement that zero third-party analytics/ad SDKs are bundled).
     * Android Manifest Permission justification table matching `permissions` in frontmatter.
     * Data Retention, Security Handling, and User Revocation/Deletion rights, plus a monitored privacy contact email.
3. **Dedicated Account & Data Deletion URL (`/apps/[slug]/delete-account`)**
   * *Use in Play Console:* App Content -> Data Safety -> Account Deletion URL.
   * If `hasUserAccounts: true`: Prominent step-by-step instructions on deleting the account inside the app AND a static web request form (`mailto:` pre-filled generator + Formspree/Web3Forms hook) allowing users to request account & associated data deletion without reinstalling the app. Clearly disclose what data is purged, what (if any) is retained for legal/fraud reasons, and the processing timeframe (e.g., within 7–30 days).
   * If `hasUserAccounts: false`: Clean official declaration confirming the app creates zero user accounts and stores zero personal data on developer servers, alongside instructions on clearing local on-device app storage.
4. **App Terms of Service / EULA (`/apps/[slug]/terms`)**
   * Clean terms covering license grant, acceptable use, in-app purchases/subscriptions (if applicable), limitation of liability, and contact info.

---

## 6. Git Free-Tier Hosting Compatibility Details
* **Base Path Support:** Read `SITE_URL` and `BASE_PATH` from environment variables in `astro.config.mjs` so the site works seamlessly whether hosted on a custom domain (`https://yourdomain.com`) or a GitHub Pages project subpath (`https://username.github.io/repo-name/`). Every internal link and asset reference must respect `import.meta.env.BASE_URL`.
* **Performance Targets:** 98–100 Lighthouse scores across Performance, Accessibility, Best Practices, and SEO; responsive down to 320px mobile screens (since many users will open Privacy Policy links inside an Android WebView or Custom Tab).

---

## 7. Deliverables Expected from AI
1. Complete project directory structure and working configuration files (`package.json`, `astro.config.mjs`, `tailwind.config.mjs`, `tsconfig.json`, `.github/workflows/deploy.yml`).
2. Strict content schema (`src/content/config.ts`) and global studio config (`src/data/siteConfig.json`).
3. Reusable, polished UI components: `Navbar`, `Footer`, `AppCard`, `FilterBar`, `InteractivePhoneMockup`, `PermissionInspector`, `ComplianceLayout`, and `CopyUrlHelper` (a dev-only or subtle copy button for Play Console URLs).
4. All global and dynamic route templates (`index.astro`, `privacy.astro`, `support.astro`, `apps/[slug]/index.astro`, `apps/[slug]/privacy.astro`, `apps/[slug]/delete-account.astro`, `apps/[slug]/terms.astro`).
5. **3 complete sample app entries** in `src/content/apps/` demonstrating different profiles:
   * Sample 1: 100% offline privacy utility (`hasUserAccounts: false`, zero permissions).
   * Sample 2: Feature-rich productivity app with specific device permissions and local storage.
   * Sample 3: Cloud-enabled app (`hasUserAccounts: true`) demonstrating the compliant web Account Deletion page.
6. A concise `README.md` with a 3-step guide explaining how to add a new app in under 2 minutes and deploy via `git push`.