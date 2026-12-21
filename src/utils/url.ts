/**
 * URL utilities — ensure all asset and page links respect Astro's BASE_URL
 * so the site works correctly on both root domains and GitHub Pages subpaths.
 *
 * Astro sets import.meta.env.BASE_URL from the `base` config value.
 * We normalise it to always have a trailing slash before concatenating.
 */

/** Normalise BASE_URL to always end with exactly one slash. */
function normalizedBase(): string {
  const base = import.meta.env.BASE_URL ?? '/';
  return base.endsWith('/') ? base : `${base}/`;
}

/**
 * Prefix a root-relative asset path with BASE_URL.
 * Relative paths and full URLs are returned as-is.
 *
 * asset('/images/apps/vault/icon.svg')
 *   root domain   → '/images/apps/vault/icon.svg'
 *   /my-repo/     → '/my-repo/images/apps/vault/icon.svg'
 */
export function asset(path: string): string {
  if (!path || !path.startsWith('/')) return path;
  return `${normalizedBase()}${path.slice(1)}`;
}

/**
 * Build an internal page URL respecting BASE_URL.
 *
 * pageUrl('apps/focus-tasks-pro')
 *   root domain   → '/apps/focus-tasks-pro'
 *   /my-repo/     → '/my-repo/apps/focus-tasks-pro'
 */
export function pageUrl(path: string = ''): string {
  const base  = normalizedBase();
  const clean = path.replace(/^\//, '');
  return clean ? `${base}${clean}` : base;
}
