import { ReactNode } from "react";

import { BackgroundColour } from "@/types/backgroundColor";

export interface ComparisonRow {
  key: string;
  feature: string;
  /** One value per product: "Yes" and "No" become icons, other text is shown. */
  values: string[];
}

export interface ComparisonTableProps {
  heading?: ReactNode;
  subheading?: string | null;
  /** Product names. The first one is highlighted. */
  products: string[];
  rows: ComparisonRow[];
  background?: BackgroundColour;
}
