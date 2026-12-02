import { Metadata } from "next/types";

import { PricingTiers } from "@/components/features/pricing-tiers";
import { Hero } from "@/components/ui/hero";
import { formatMetaData } from "@/helpers/metaData";
import { fetchPricingPageByUid } from "@/lib/prismic/pricing";
import { RenderSchemas } from "@/components/schema";
import {
  buildFaqSchemaFromSlices,
  buildProductSchema,
} from "@/schema/structured-data";
import {
  fetchPricingAlternates,
  regionalPricingUrl,
} from "@/helpers/pricing-alternates";
import { SliceZone } from "@prismicio/react";
import { components } from "slices";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }): Promise<Metadata> {
  try {
    const [{ meta }, languages] = await Promise.all([
      fetchPricingPageByUid(params.uid),
      fetchPricingAlternates(),
    ]);
    // Each regional page is its own canonical (it used to point at /pricing,
    // which is only a location redirect) and links its siblings via hreflang.
    const url = regionalPricingUrl(params.uid);

    return formatMetaData(
      meta.title,
      meta.description,
      url,
      undefined,
      languages,
    );
  } catch {
    return null;
  }
}

const PricingPage = async ({ params }) => {
  try {
    const { heading, schemas, slices, pricing } = await fetchPricingPageByUid(
      params.uid,
    );
    const region = params.uid;
    const productSchema = buildProductSchema(region, pricing.currency, [
      {
        name: "Pay-as-you-go",
        basePrice: pricing.payg.base_price,
        description:
          "Low monthly base plus a per-completed-lesson fee. Best for new or low-volume agencies.",
      },
      {
        name: "Startup",
        basePrice: pricing.startup.base_price,
        description:
          "Higher monthly base with reduced per-lesson fees. Best for established agencies running 100+ lessons per month.",
      },
      {
        name: "Enterprise",
        basePrice: pricing.enterprise.base_price,
        description:
          "Flat fee for very large agencies. Includes dedicated account management.",
      },
    ]);
    const faqSchema = buildFaqSchemaFromSlices(slices);
    // The product schema above is the single source for this page's software
    // entity, with region-correct prices and a consistent rating. Drop any
    // WebApplication/SoftwareApplication attached in Prismic: it was only on
    // some regions, always priced in GBP, and duplicated the entity.
    const cmsSchemas = (schemas ?? []).filter(
      (schema) =>
        !["WebApplication", "SoftwareApplication"].includes(schema?.["@type"]),
    );
    return (
      <>
        <RenderSchemas
          schemas={[productSchema, faqSchema, ...cmsSchemas].filter(Boolean)}
        />
        <Hero heading={heading} headingVariant="div" />
        <PricingTiers region={region} pricing={pricing} />
        <SliceZone
          slices={slices}
          components={components}
          context={{ pageFaqSchema: true }}
        />
      </>
    );
  } catch {
    return notFound();
  }
};

export default PricingPage;
