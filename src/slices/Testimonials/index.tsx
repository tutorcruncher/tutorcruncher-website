import { Content, isFilled } from "@prismicio/client";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";

import { TestimonialSlider } from "@/components/features/testimonials/testimonial-slider";
import { formatTestimonials } from "@/lib/prismic/format/testimonials";
import { BackgroundColour } from "@/types/backgroundColor";
import { createClient } from "prismicio";

/**
 * Props for `Testimonials`.
 */
export type TestimonialsProps = SliceComponentProps<Content.TestimonialsSlice>;

/**
 * Component for "Testimonials" Slices.
 */

const queryOptions = {
  page: 1,
};

const Testimonials = async ({ slice }: TestimonialsProps) => {
  const client = createClient();

  let testimonials = [];
  // Skip empty rows so an unfilled link can't put an undefined id in the query.
  const testimonialIds = slice.primary.testimonials
    .map((item) => item.testimonial)
    .filter(isFilled.contentRelationship)
    .map((testimonial) => testimonial.id);

  if (testimonialIds.length !== 0) {
    const { results } = await client.getByIDs(testimonialIds, queryOptions);
    testimonials = results;
  } else {
    const { results } = await client.getByType("testimonial", queryOptions);
    testimonials = results;
  }

  const formattedTestimonials = formatTestimonials(testimonials);

  const background =
    (slice.primary.background_colour?.toLowerCase() as BackgroundColour) ||
    "blue";

  return (
    <TestimonialSlider
      heading={
        slice.primary.heading.length > 0 ? (
          <PrismicRichText field={slice.primary.heading} />
        ) : undefined
      }
      testimonials={formattedTestimonials}
      background={background}
    />
  );
};

export default Testimonials;
