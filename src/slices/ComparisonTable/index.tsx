import { asText, Content, isFilled } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import type { JSX } from "react";

import { ComparisonTable as ComparisonTableComponent } from "@/components/features/comparison-table";
import { backgroundColor } from "@/helpers/backgroundColor";

/**
 * Props for `ComparisonTable`.
 */
export type ComparisonTableProps =
  SliceComponentProps<Content.ComparisonTableSlice>;

/**
 * Component for "ComparisonTable" Slices.
 */
const ComparisonTable = ({
  slice,
}: ComparisonTableProps): JSX.Element | null => {
  const { heading, subheading, table, background_colour } = slice.primary;

  if (!isFilled.table(table)) return null;

  // The header row names the products; its first cell sits above the features.
  const [, ...products] = (table.head?.rows[0]?.cells ?? []).map((cell) =>
    asText(cell.content).trim()
  );

  if (!products.length) return null;

  const rows = table.body.rows.map(({ key, cells }) => {
    const [feature = "", ...values] = cells.map((cell) =>
      asText(cell.content).trim()
    );

    return { key, feature, values };
  });

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
    >
      <ComparisonTableComponent
        heading={heading}
        subheading={subheading}
        products={products}
        rows={rows}
        background={backgroundColor(background_colour)}
      />
    </section>
  );
};

export default ComparisonTable;
