import clsx from "clsx";

import { Body } from "@/components/ui/body";
import { Heading } from "@/components/ui/heading";
import { CheckCircleSvg } from "@/svgs/check-circle";
import { CrossCircleSvg } from "@/svgs/cross-circle";
import LogoSvg from "@/svgs/logo";

import styles from "./comparison-table.module.scss";
import { ComparisonTableProps } from "./types";

const ProductName = ({ name }: { name: string }) =>
  name.toLowerCase() === "tutorcruncher" ? (
    <span className={styles.logo}>
      <LogoSvg />
      <span className="sr-only">{name}</span>
    </span>
  ) : (
    <>{name}</>
  );

const Value = ({ value }: { value: string }) => {
  const answer = value.toLowerCase();

  if (answer === "yes") {
    return (
      <span className={styles.yes}>
        <CheckCircleSvg />
        <span className="sr-only">Yes</span>
      </span>
    );
  }

  if (answer === "no" || !answer) {
    return (
      <span className={styles.no}>
        <CrossCircleSvg />
        <span className="sr-only">No</span>
      </span>
    );
  }

  return <>{value}</>;
};

export const ComparisonTable = ({
  heading,
  subheading,
  products,
  rows,
  background = "white",
}: ComparisonTableProps) => (
  <Body
    background={background}
    heading={
      heading || subheading ? (
        <>
          {heading ? (
            <Heading variant="h2" center noMargin>
              {heading}
            </Heading>
          ) : null}
          {subheading ? (
            <p className={styles.subheading}>{subheading}</p>
          ) : null}
        </>
      ) : null
    }
  >
    {/* Focusable so keyboard users can scroll wide tables sideways. */}
    <div
      className={clsx(styles.scroller, styles[background])}
      role="region"
      aria-label="Feature comparison"
      tabIndex={0}
    >
      <table className={styles.table}>
        <thead>
          <tr>
            <td />
            {products.map((product, index) => (
              <th
                key={index}
                scope="col"
                style={{ width: `${55 / products.length}%` }}
              >
                <ProductName name={product} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ key, feature, values }) =>
            // A row with a name but no values is a section title.
            values.every((value) => !value) ? (
              <tr key={key} className={styles.section}>
                <th scope="row">{feature}</th>
                {products.map((_, index) => (
                  <td key={index} />
                ))}
              </tr>
            ) : (
              <tr key={key}>
                <th scope="row">{feature}</th>
                {products.map((_, index) => (
                  <td key={index}>
                    <Value value={values[index] ?? ""} />
                  </td>
                ))}
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  </Body>
);
