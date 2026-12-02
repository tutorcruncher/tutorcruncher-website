import { Integration } from "./types";

/**
 * Integrations to show at a fixed position within their category, since
 * Prismic has no ordering field and otherwise returns them in creation order.
 * Positions are zero-based: on the three-column grid, 1 is the top middle.
 */
const PINNED_POSITIONS: Record<string, Record<string, number>> = {
  "Online Classrooms": { Bobbin: 1 },
};

const applyPinnedPositions = (
  category: string,
  items: Integration[],
): Integration[] => {
  const pins = PINNED_POSITIONS[category];
  if (!pins) return items;

  const ordered = items.filter((item) => !(item.title in pins));
  Object.entries(pins)
    .sort(([, a], [, b]) => a - b)
    .forEach(([title, position]) => {
      const pinned = items.find((item) => item.title === title);
      if (pinned) ordered.splice(position, 0, pinned);
    });
  return ordered;
};

export function groupIntegrationsByCategory(
  items: Integration[],
): Record<string, Integration[]> {
  const customOrder = [
    "Payments",
    "Online Classrooms",
    "Accounting Platforms",
    "Other Integrations",
  ];

  const groupedItems = items.reduce(
    (acc, item) => {
      const categoryTitle = item.category;

      if (!categoryTitle) {
        return acc;
      }

      if (!acc[categoryTitle]) {
        acc[categoryTitle] = [];
      }

      acc[categoryTitle].push(item);

      return acc;
    },
    {} as Record<string, Integration[]>,
  );

  const sortedGroupedItems = customOrder.reduce(
    (sortedAcc, category) => {
      if (groupedItems[category]) {
        sortedAcc[category] = applyPinnedPositions(
          category,
          groupedItems[category],
        );
      }
      return sortedAcc;
    },
    {} as Record<string, Integration[]>,
  );

  return sortedGroupedItems;
}
