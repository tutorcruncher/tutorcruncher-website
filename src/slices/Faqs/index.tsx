import { asText, Content } from "@prismicio/client";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import type { JSX } from "react";

import { RenderSchemas } from "@/components/schema";
import { FaqsList } from "@/components/features/faqs/faqs-list";
import { backgroundColor } from "@/helpers/backgroundColor";
import { buildFaqSchema } from "@/schema/structured-data";

/**
 * Props for `Faqs`.
 */
export type FaqsProps = SliceComponentProps<
  Content.FaqsSlice,
  { pageFaqSchema?: boolean }
>;

/**
 * Component for "Faqs" Slices.
 */
const Faqs = async ({ slice, context }: FaqsProps): Promise<JSX.Element> => {
  const faqs = slice.primary.faqs;
  const background = backgroundColor(slice.primary.background_colour);
  const title = slice.primary.title || "Frequently Asked Questions";
  const formattedFaqs = faqs.map((faq) => {
    return {
      question: faq.question,
      answer: <PrismicRichText field={faq.answer} />,
    };
  });
  // Pages that emit one merged FAQPage for all their Faqs slices (see
  // buildFaqSchemaFromSlices) set `pageFaqSchema` so this slice doesn't add a
  // second, competing block.
  const faqSchema = context?.pageFaqSchema
    ? null
    : buildFaqSchema(
        faqs.map((faq) => ({
          question: faq.question,
          answer: asText(faq.answer),
        })),
      );

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
    >
      {faqSchema ? <RenderSchemas schemas={[faqSchema]} /> : null}
      <FaqsList faqs={formattedFaqs} background={background} title={title} />
    </section>
  );
};

export default Faqs;
