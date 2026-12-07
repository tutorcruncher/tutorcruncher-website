import { createClient } from "prismicio";
import { formatFeaturesLandingPage } from "./format/features";
import { fetchSchemas } from "./helpers";

export const fetchFeaturesLandingPage = async () => {
  const client = createClient();
  try {
    const { data } = await client.getSingle("features");
    const allFeatures = await client.getAllByType("feature", {
      orderings: {
        field: "my.feature.order",
        direction: "asc",
      },
    });
    const schemas = await fetchSchemas(data.schemas);
    return formatFeaturesLandingPage(data, allFeatures, schemas);
  } catch (error) {
    console.error("Error fetching integrations:", error);
  }
};

export interface FeatureLink {
  uid: string;
  title: string;
  link: string;
  description?: string;
}

// Just the fields the header menu needs, as this is fetched on every page. If
// it fails, the header falls back to a plain link to /features.
export const fetchFeatureLinks = async (): Promise<FeatureLink[]> => {
  const client = createClient();
  try {
    const features = await client.getAllByType("feature", {
      fetch: ["feature.heading", "feature.list_text"],
      orderings: {
        field: "my.feature.order",
        direction: "asc",
      },
    });
    return features
      .filter((feature) => feature.data.heading)
      .map((feature) => ({
        uid: feature.uid,
        title: feature.data.heading,
        link: `/features/${feature.uid}`,
        description: feature.data.list_text,
      }));
  } catch (error) {
    console.error("Error fetching feature links:", error);
    return [];
  }
};
