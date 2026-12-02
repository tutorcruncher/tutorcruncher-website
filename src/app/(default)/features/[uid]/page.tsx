import { notFound } from "next/navigation";
import { Metadata } from "next/types";

import { formatMetaData } from "@/helpers/metaData";
import { createClient } from "prismicio";
import { SliceZone } from "@prismicio/react";
import { components } from "slices";

import { RenderSchemas } from "@/components/schema";
import { buildFaqSchemaFromSlices } from "@/schema/structured-data";

export async function generateMetadata({ params }): Promise<Metadata> {
  try {
    const client = createClient();
    const { data } = await client.getByUID("feature", params.uid);

    const url = `https://tutorcruncher.com/features/${params.uid}`;

    return formatMetaData(data.meta_title, data.meta_description, url);
  } catch {
    return null;
  }
}

export async function generateStaticParams() {
  const client = createClient();

  const features = await client.getAllByType("feature");

  return features.map((article) => ({
    uid: article.uid,
  }));
}

const FeaturePage = async ({ params }) => {
  try {
    const client = createClient();
    const content = await client.getByUID("feature", params.uid);
    // One FAQPage for every FAQ on the page, however many Faqs slices it's
    // split across, so AI answers and rich results can lift each answer.
    const faqSchema = buildFaqSchemaFromSlices(content.data.slices);
    return (
      <>
        {faqSchema ? <RenderSchemas schemas={[faqSchema]} /> : null}
        <SliceZone
          slices={content.data.slices}
          components={components}
          context={{ showHeroActions: true, pageFaqSchema: true }}
        />
      </>
    );
  } catch {
    return notFound();
  }
};

export default FeaturePage;
