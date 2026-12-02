import blogRedirects from "../../redirects/blog";
import integrationsRedirects from "../../redirects/integrations";
import miscellaneousRedirects from "../../redirects/miscellaneous";

type Redirect = { source: string; destination: string };

// Exact-path, on-site redirects only (no `:param` patterns, no external
// destinations) — enough to tell where a fixed page URL really lives.
const internalRedirects = new Map(
  (
    [
      ...blogRedirects,
      ...integrationsRedirects,
      ...miscellaneousRedirects,
    ] as Redirect[]
  )
    .filter(
      ({ source, destination }) =>
        !source.includes(":") && destination.startsWith("/"),
    )
    .map(({ source, destination }) => [source, destination]),
);

/**
 * Follows next.config.js redirects for a site path, e.g. `/tutoring-online`
 * → `/online-tutoring`. Sitemaps must list the final URL: a redirecting URL
 * wastes crawl budget and Search Console flags it as an error.
 */
export const resolveRedirect = (path: string): string => {
  let resolved = path;
  const seen = new Set<string>();
  while (internalRedirects.has(resolved) && !seen.has(resolved)) {
    seen.add(resolved);
    resolved = internalRedirects.get(resolved);
  }
  return resolved;
};
