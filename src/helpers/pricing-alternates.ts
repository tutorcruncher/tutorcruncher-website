import { createClient } from "prismicio";

import { countryToPricingMap } from "./get-country-path";

const SITE_URL = "https://tutorcruncher.com";

export const PRICING_URL = `${SITE_URL}/pricing`;

export const regionalPricingUrl = (region: string) =>
  `${PRICING_URL}/${region}`;

/**
 * hreflang alternates linking every regional pricing page.
 *
 * Each region is tagged with the countries the /pricing location redirect
 * sends there (e.g. /pricing/eu covers en-IE, en-DE, en-FR…), so search
 * engines show searchers the same page the redirect would. Regions with a
 * Prismic page but no entry in the redirect map (e.g. /pricing/jp) are tagged
 * with their own country code. /pricing is the x-default.
 *
 * Every regional page emits this same complete set — hreflang is ignored
 * unless it is reciprocal — while each keeps its own self-referencing
 * canonical.
 */
export const fetchPricingAlternates = async (): Promise<
  Record<string, string>
> => {
  const client = createClient();
  const docs = await client.getAllByType("pricing");

  const languages: Record<string, string> = {};

  for (const { uid } of docs) {
    if (!uid) continue;
    const countries = countryToPricingMap[uid] ?? [uid];
    for (const country of countries) {
      languages[`en-${country.toUpperCase()}`] = regionalPricingUrl(uid);
    }
  }

  languages["x-default"] = PRICING_URL;

  return languages;
};
