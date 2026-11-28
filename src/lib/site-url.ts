/**
 * site-url.ts — the one canonical site address.
 *
 * NEXT_PUBLIC_SITE_URL is read here and nowhere else. The value is
 * normalised because a stray trailing newline or slash in the hosting
 * dashboard otherwise leaks into every sitemap <loc>, the robots.txt
 * Sitemap line and og:url. Unset or blank falls back to production.
 *
 * Holds no secrets, so it is safe to import from client code.
 */
const PRODUCTION_URL = "https://trustcore-media.vercel.app";

function normalizeSiteUrl(raw: string | undefined): string {
  // Leading whitespace, then any mix of trailing whitespace and slashes.
  const cleaned = (raw ?? "").trim().replace(/[\s/]+$/, "");
  return cleaned || PRODUCTION_URL;
}

/** Origin of the live site, no trailing slash. */
export const SITE_URL = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

/** Hostname the live site is served on, e.g. "trustcore-media.vercel.app". */
export const SITE_HOSTNAME = new URL(SITE_URL).hostname;
