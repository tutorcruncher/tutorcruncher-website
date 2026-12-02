/**
 * Flags pages pass to their slices through `<SliceZone context={...}>`.
 */
export type SliceContext = {
  showHeroActions?: boolean;
  isPrivacyPage?: boolean;
  isArticle?: boolean;
};
