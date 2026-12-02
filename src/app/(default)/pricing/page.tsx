import { Metadata } from "next/types";

import { formatMetaData } from "@/helpers/metaData";
import {
  fetchPricingAlternates,
  PRICING_URL,
} from "@/helpers/pricing-alternates";

import { PricingRedirect } from "./pricing-redirect";

/**
 * /pricing has no content of its own: it redirects each visitor to their
 * regional pricing page. It still needs a title and description, since it is
 * the x-default in the regional pages' hreflang set and is what search
 * engines show searchers outside every listed region.
 */
export async function generateMetadata(): Promise<Metadata> {
  const languages = await fetchPricingAlternates();

  return formatMetaData(
    "Tutoring Software Pricing | TutorCruncher",
    "See TutorCruncher pricing for tutoring businesses of every size, from pay-as-you-go to Startup and Enterprise plans. Start a free 2-week trial.",
    PRICING_URL,
    undefined,
    languages,
  );
}

const PricingPage = () => <PricingRedirect />;

export default PricingPage;
