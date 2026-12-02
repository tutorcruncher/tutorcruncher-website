import { createClient } from "prismicio";
import { resolveRedirect } from "@/helpers/redirects";

const BASE_URL = "https://tutorcruncher.com";

const toUrl = (path: string) => `${BASE_URL}${resolveRedirect(`/${path}`)}`;

const formatEntries = (docs, pathFormatter) =>
  Array.isArray(docs)
    ? docs.map((doc) => ({
        url: toUrl(pathFormatter(doc)),
        lastModified: new Date(doc.last_publication_date)
          .toISOString()
          .split("T")[0],
      }))
    : [
        {
          url: toUrl(pathFormatter(docs)),
          lastModified: new Date(docs.last_publication_date)
            .toISOString()
            .split("T")[0],
        },
      ];

export default async function sitemap() {
  const client = createClient();

  const [
    home,
    integrationsLanding,
    featuresLanding,
    contact,
    reviews,
    releases,
    pages,
    articles,
    solutions,
    features,
    pricing,
    usLanding,
    community,
  ] = await Promise.all([
    client.getSingle("home_page"),
    client.getSingle("integrations"),
    client.getSingle("features"),
    client.getSingle("contact"),
    client.getSingle("reviews"),
    client.getSingle("releases"),
    client.getAllByType("page"),
    client.getAllByType("article"),
    client.getAllByType("solutions"),
    client.getAllByType("feature"),
    client.getAllByType("pricing"),
    // Unpublished in some environments — resolve to null rather than
    // rejecting Promise.all and taking down the whole sitemap.
    client.getSingle("us_landing").catch(() => null),
    client.getSingle("community").catch(() => null),
  ]);

  const homeEntries = formatEntries(home, () => "");
  const pageEntries = formatEntries(pages, (doc) => doc.uid);
  const articleEntries = formatEntries(articles, (doc) => `blog/${doc.uid}`);
  const solutionEntries = formatEntries(
    solutions,
    (doc) => `solutions/${doc.uid}`,
  );
  const featureEntries = formatEntries(
    features,
    (doc) => `features/${doc.uid}`,
  );
  const featureLandingEntries = formatEntries(
    featuresLanding,
    () => "features",
  );
  const integrationEntries = formatEntries(
    integrationsLanding,
    () => "integrations",
  );
  // /pricing itself only redirects by location, but it is the x-default in the
  // regional pages' hreflang set, so it is listed alongside them.
  const pricingEntries = [
    {
      url: toUrl("pricing"),
      lastModified: pricing
        .map((doc) => doc.last_publication_date)
        .sort()
        .at(-1)
        ?.split("T")[0],
    },
    ...formatEntries(pricing, (doc) => `pricing/${doc.uid}`),
  ];
  const usLandingEntries = usLanding
    ? formatEntries(usLanding, () => "us")
    : [];
  const communityEntries = community
    ? formatEntries(community, () => "events")
    : [];
  const contactEntries = formatEntries(contact, () => "contact");
  const reviewEntries = formatEntries(reviews, () => "reviews");
  const releasesEntries = formatEntries(releases, () => "changes");

  return [
    ...homeEntries,
    ...usLandingEntries,
    ...communityEntries,
    ...pageEntries,
    ...articleEntries,
    ...solutionEntries,
    ...featureEntries,
    ...featureLandingEntries,
    ...integrationEntries,
    ...pricingEntries,
    ...contactEntries,
    ...reviewEntries,
    ...releasesEntries,
  ];
}
