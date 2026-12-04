import styles from "./popular-badge.module.scss";

/** Sits on the top edge of its card, which must be `position: relative`. */
export const PopularBadge = () => (
  <span className={styles.popularBadge}>Most popular</span>
);
