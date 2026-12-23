/**
 * Content Collection Schema — Pro+ Developers Lab
 *
 * Every field here maps 1-to-1 with the Google Play Data Safety form
 * and the auto-generated per-app privacy policy page.
 *
 * To add a new app: create src/content/apps/<slug>.mdx with these fields.
 * Zero UI edits required — Astro rebuilds and deploys automatically.
 */
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// ── Permission entry ─────────────────────────────────────────────────────────
const permissionSchema = z.object({
  /** Android permission constant, e.g. "android.permission.INTERNET" */
  name: z.string(),
  /** Plain-language justification shown in the Permission Inspector */
  purpose: z.string(),
  /** true = the app works without this permission (user may deny) */
  isOptional: z.boolean().default(false),
});

// ── Release note entry ───────────────────────────────────────────────────────
const releaseNoteSchema = z.object({
  version: z.string(),
  date: z.string(),            // ISO 8601, e.g. "2024-11-15"
  highlights: z.array(z.string()),
});

// ── Screenshot entry ─────────────────────────────────────────────────────────
const screenshotSchema = z.object({
  src: z.string(),             // e.g. /images/apps/<slug>/screen-1.webp
  caption: z.string(),
});

// ── Main App schema ──────────────────────────────────────────────────────────
const appSchema = z.object({
  // Identity
  title:       z.string(),
  packageName: z.string(),   // e.g. com.propluslab.privacyvault
  tagline:     z.string(),   // ≤ 80 chars — shown on AppCard

  // Classification
  category: z.enum([
    'Utilities', 'Productivity', 'Privacy',
    'Finance', 'Media', 'Security', 'Tools', 'Lifestyle',
  ]),
  status: z.enum(['published', 'beta', 'coming-soon']),

  // Version metadata
  version:    z.string(),       // e.g. "2.4.1"
  minAndroid: z.string(),       // e.g. "Android 10+"

  // Store links
  playStoreUrl: z.string().url(),

  // Assets
  icon:        z.string(),      // /images/apps/<slug>/icon.webp
  screenshots: z.array(screenshotSchema).default([]),
  interactiveDemoUrl: z.string().optional(), // iframe-embeddable URL

  // Privacy classification (drives badge color + policy template)
  privacyTier: z.enum([
    '100% Offline / Zero Data',
    'Local-First',
    'Cloud Sync',
  ]),

  // Google Play Data Safety fields — auto-populate the privacy policy page
  permissions:   z.array(permissionSchema).default([]),
  dataCollected: z.array(z.string()).default(['None — 100% local processing']),
  thirdPartySdks: z.array(z.string()).default(['None']),
  hasUserAccounts: z.boolean().default(false),

  // Changelog
  releaseNotes: z.array(releaseNoteSchema).default([]),

  // ISO date, displayed in the privacy policy "Last Updated" header
  lastUpdated: z.string(),

  // Optional: set true to pin this app to the top of the showcase grid
  featured: z.boolean().default(false),
});

// ── Collection definition ────────────────────────────────────────────────────
const apps = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base:    './src/content/apps',
  }),
  schema: appSchema,
});

export const collections = { apps };
