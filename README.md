# Pro+ Developers Lab — Developer Portfolio & Google Play Compliance Hub

Official portfolio, interactive demo hub, and Google Play compliance portal for
**Pro+ Developers Lab | Trusted Apps | 100% Privacy**.

Built with [Astro 5](https://astro.build) · Tailwind CSS · Alpine.js

---

## ⚡ 3-Step Guide: Add a New App in Under 2 Minutes

### Step 1 — Create the app content file

```bash
cp src/content/apps/focus-tasks-pro.mdx src/content/apps/your-app-slug.mdx
```

Edit the frontmatter fields (see schema below). The filename **IS** the URL slug — so
`your-app-slug.mdx` becomes `/apps/your-app-slug`.

### Step 2 — Add app assets

```
public/images/apps/your-app-slug/
  icon.svg          ← 1:1 app icon (SVG or .webp)
  screen-1.svg      ← screenshot 1
  screen-2.svg      ← screenshot 2
  screen-3.svg      ← screenshot 3
```

### Step 3 — Deploy

```bash
git add .
git commit -m "feat: add YourAppName"
git push origin main
```

GitHub Actions builds and deploys automatically. All 4 Google Play compliance URLs
are live immediately:

| Play Console field | URL |
|---|---|
| Store Listing → Website | `https://your-domain.com/apps/your-app-slug` |
| Privacy Policy | `https://your-domain.com/apps/your-app-slug/privacy` |
| Data Safety → Account Deletion | `https://your-domain.com/apps/your-app-slug/delete-account` |
| Terms of Service | `https://your-domain.com/apps/your-app-slug/terms` |

---

## 🗂️ App Frontmatter Schema

```yaml
---
title: "Your App Name"           # As shown on Google Play
packageName: "com.propluslab.yourapp"
tagline: "One-line value proposition (≤80 chars)"
category: "Privacy"              # Utilities|Productivity|Privacy|Finance|Media|Security|Tools|Lifestyle
status: "published"              # published|beta|coming-soon
version: "1.0.0"
minAndroid: "Android 10+"
playStoreUrl: "https://play.google.com/store/apps/details?id=com.propluslab.yourapp"
icon: "/images/apps/your-app-slug/icon.svg"
screenshots:
  - src: "/images/apps/your-app-slug/screen-1.svg"
    caption: "Main screen"
privacyTier: "100% Offline / Zero Data"   # 100% Offline / Zero Data|Local-First|Cloud Sync
permissions: []                  # Empty = zero permissions
# permissions:
#   - name: "android.permission.POST_NOTIFICATIONS"
#     purpose: "Plain-language reason"
#     isOptional: true
dataCollected:
  - "None — 100% local processing"
thirdPartySdks:
  - "None"
hasUserAccounts: false
releaseNotes:
  - version: "1.0.0"
    date: "2025-01-01"
    highlights:
      - "Initial release"
lastUpdated: "2025-01-01"
---

Write your app description here in Markdown. This content appears on the app's landing page.

## Key Features

- Feature 1
- Feature 2
```

---

## 🚀 Local Development

```bash
npm install
npm run dev        # → http://localhost:4321
npm run build      # Outputs to dist/
npm run preview    # Preview the production build
```

---

## ⚙️ Configuration

### Global site settings — `src/data/siteConfig.json`

| Field | Purpose |
|---|---|
| `developerName` | **Critical** — exact string for Google Play bot verification |
| `contactEmail` | Privacy contact (shown in all compliance pages) |
| `formEndpoint` | Formspree ID for the support/deletion forms |
| `playStoreDeveloperUrl` | Link to your Play Store developer page |

### Environment variables (for deployment)

| Variable | Default | Purpose |
|---|---|---|
| `SITE_URL` | `https://propluslab.github.io` | Full site URL (no trailing slash) |
| `BASE_PATH` | *(empty)* | Subpath for GitHub Pages project repos, e.g. `/repo-name` |

**Custom domain** (recommended for Play Console):
```
SITE_URL=https://propluslab.dev
BASE_PATH=
```

**GitHub Pages project repo** (`username.github.io/repo-name`):
```
SITE_URL=https://username.github.io
BASE_PATH=/repo-name
```

Set these in GitHub → Settings → Secrets and variables → Actions → **Variables**.

---

## 🔧 GitHub Pages Setup

1. Push to a repository named `propluslab.github.io` (or any repo name).
2. Go to **Settings → Pages → Source** → select **GitHub Actions**.
3. Push to `main` — the workflow in `.github/workflows/deploy.yml` handles the rest.

---

## 📋 Google Play Console Checklist

For each app, copy these URLs into Play Console:

- [ ] **Store Listing → Website URL** → `https://yourdomain.com/apps/<slug>`
- [ ] **App Content → Privacy Policy** → `https://yourdomain.com/apps/<slug>/privacy`
- [ ] **Data Safety → Account Deletion** → `https://yourdomain.com/apps/<slug>/delete-account`
- [ ] **Store Listing → Terms of Service** → `https://yourdomain.com/apps/<slug>/terms`

The "Copy page URL" button on each compliance page makes this one click.

---

## 📂 Project Structure

```
src/
  content/
    apps/           ← One .mdx file per app — the only place you need to edit
    config.ts       ← Zod schema (edit only if adding new fields)
  data/
    siteConfig.json ← Global studio config
  components/       ← Reusable UI — no edits needed for new apps
  layouts/          ← BaseLayout + ComplianceLayout
  pages/
    index.astro     ← Homepage with live filter
    privacy.astro   ← Studio-wide privacy hub
    support.astro   ← FAQ + contact form
    testers.astro   ← Beta tester portal
    apps/[slug]/
      index.astro         ← App landing + phone mockup
      privacy.astro       ← Google Play privacy policy
      delete-account.astro ← Account deletion page
      terms.astro         ← Terms of Service
public/
  images/apps/      ← App icons and screenshots
  app-ads.txt       ← AdMob verification
  robots.txt
  .nojekyll
```

---

## 🔒 Privacy Architecture

All compliance pages are **pre-rendered as static HTML** with:
- No JavaScript required to read policy text
- No login walls
- No redirects
- Visible developer entity string on every page: `Pro+ Developers Lab | Trusted Apps | 100% Privacy`

This satisfies Google Play's automated crawler requirements for privacy policy, account deletion,
and app-ads.txt verification.
