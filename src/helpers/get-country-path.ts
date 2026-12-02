/**
 * Which regional pricing page (/pricing/<key>) serves visitors from each
 * country (ISO 3166-1 alpha-2, lower case). Drives both the /pricing location
 * redirect and the hreflang tags on the regional pricing pages, so the two
 * always agree.
 */
export const countryToPricingMap: Record<string, string[]> = {
  au: ["au"],
  ca: ["ca"],
  eu: [
    "at",
    "be",
    "cy",
    "ee",
    "fi",
    "fr",
    "de",
    "gr",
    "ie",
    "it",
    "lv",
    "lt",
    "lu",
    "mt",
    "nl",
    "pt",
    "sk",
    "si",
    "es",
  ],
  gb: ["gb", "bg", "hr", "cz", "hu", "pl", "ro", "se"],
  us: ["us"],
  za: ["za"],
};

export const getCountryPath = (country: string) => {
  for (const [pricingPath, countries] of Object.entries(countryToPricingMap)) {
    if (countries.includes(country.toLowerCase())) {
      return pricingPath;
    }
  }
};
