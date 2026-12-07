"use client";

import clsx from "clsx";
import { usePathname } from "next/dist/client/components/navigation";
import Link from "next/dist/client/link";
import type { Dispatch, MouseEvent, SetStateAction } from "react";
import { useEffect, useRef, useState } from "react";

import { Action } from "@/components/ui/action";
import type { FeatureLink } from "@/lib/prismic/features";

import { FEATURES_MENU } from "./features-menu-data";
import styles from "./navigation.module.scss";
import { SolutionsMenu } from "./solutions-menu";
import { ChevronDown } from "@/svgs/chevron-down";
import TrackingLink from "@/components/ui/tracking-link/tracking-link";

interface NavigationItem {
  title: string;
  link: string;
  mobileOnly?: boolean;
  children?: {
    title: string;
    link: string;
    description?: string;
    icon?: string;
  }[];
  wide?: boolean;
}

const getNavigationItems = (featureLinks: FeatureLink[]): NavigationItem[] => [
  {
    title: "Home",
    link: "/",
    mobileOnly: true,
  },
  {
    title: "Solutions",
    link: "/solutions",
  },
  {
    title: "Features",
    link: "/features",
    wide: true,
    children: featureLinks.length
      ? [
          ...featureLinks.map(({ uid, title, link, description }) => ({
            title,
            link,
            description: FEATURES_MENU[uid]?.description ?? description,
            icon: FEATURES_MENU[uid]?.icon,
          })),
          { title: "View all features", link: "/features" },
        ]
      : undefined,
  },
  {
    title: "Integrations",
    link: "/integrations",
  },
  {
    title: "Pricing",
    link: "/pricing",
  },
  {
    title: "Knowledge Hub",
    link: "/blog",
    children: [
      { title: "Blog", link: "/blog" },
      { title: "Events", link: "/events" },
    ],
  },
];

interface NavigationProps {
  navigationOpen: boolean;
  setNavigationOpen: Dispatch<SetStateAction<boolean>>;
  featureLinks: FeatureLink[];
}

export const Navigation = ({
  navigationOpen,
  setNavigationOpen,
  featureLinks,
}: NavigationProps) => {
  const pathname = usePathname();
  const [solutionsVisbile, setSolutionsVisible] = useState(false);
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);
  const subMenuRef = useRef<HTMLLIElement>(null);

  const handleToggleSolutionsMenu = (event) => {
    event.stopPropagation();
    setOpenSubMenu(null);
    setSolutionsVisible((prev) => !prev);
  };

  const handleToggleSubMenu = (event: MouseEvent, title: string) => {
    event.stopPropagation();
    setSolutionsVisible(false);
    setOpenSubMenu((prev) => (prev === title ? null : title));
  };

  useEffect(() => {
    const handleClickOutside = (event: globalThis.MouseEvent) => {
      if (
        subMenuRef.current &&
        !subMenuRef.current.contains(event.target as Node)
      ) {
        setOpenSubMenu(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const linkHrefPathname = new URL(event.currentTarget.href).pathname;
    if (linkHrefPathname === pathname) {
      setNavigationOpen(false);
      setSolutionsVisible(false);
      setOpenSubMenu(null);
    }
  };

  useEffect(() => {
    setNavigationOpen(false);
    setSolutionsVisible(false);
    setOpenSubMenu(null);
    document.body.className = "";
  }, [pathname, setNavigationOpen]);

  return (
    <nav className={clsx(styles.primaryNav, [navigationOpen && styles.open])}>
      <ul>
        {getNavigationItems(featureLinks).map((item) => {
          return (
            <li
              key={item.title}
              ref={openSubMenu === item.title ? subMenuRef : undefined}
              className={clsx(styles.hasChildren, {
                [styles.mobileOnly]: item.mobileOnly,
                [styles.hasSubMenu]: item.children && !item.wide,
              })}
            >
              {item.title === "Solutions" ? (
                <>
                  <button
                    type="button"
                    onClick={handleToggleSolutionsMenu}
                    className={clsx(
                      styles.navigationLink,
                      solutionsVisbile && styles.solutionsVisible,
                    )}
                  >
                    <span>{item.title}</span>
                    <ChevronDown />
                  </button>
                  <SolutionsMenu
                    solutionsVisbile={solutionsVisbile}
                    setSolutionsVisible={setSolutionsVisible}
                  />
                </>
              ) : item.children ? (
                <>
                  <button
                    type="button"
                    onClick={(e) => handleToggleSubMenu(e, item.title)}
                    aria-expanded={openSubMenu === item.title}
                    className={clsx(
                      styles.navigationLink,
                      openSubMenu === item.title && styles.solutionsVisible,
                    )}
                  >
                    <span>{item.title}</span>
                    <ChevronDown />
                  </button>
                  {/* Hidden rather than unmounted, so crawlers see the links */}
                  <ul
                    className={clsx(styles.subMenu, item.wide && styles.wide)}
                    hidden={openSubMenu !== item.title}
                  >
                    {item.children.map((child) => (
                      <li key={child.link}>
                        <Link
                          href={child.link}
                          className={styles.subMenuLink}
                          onClick={(e) => handleLinkClick(e)}
                        >
                          {child.icon ? (
                            <span className={styles.subMenuIcon}>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="currentColor"
                                aria-hidden="true"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d={child.icon}
                                />
                              </svg>
                            </span>
                          ) : null}
                          <span className={styles.subMenuText}>
                            {child.title}
                            {child.description ? (
                              <span className={styles.subMenuDescription}>
                                {child.description}
                              </span>
                            ) : null}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <Link
                  href={item.link}
                  className={styles.navigationLink}
                  onClick={(e) => handleLinkClick(e)}
                >
                  {item.title}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
      <div className={styles.mobileActions}>
        <Action href="/login-redirect" variant="outline">
          Login
        </Action>
        <TrackingLink
          url="https://app.tutorcruncher.com/start/1/"
          text="Start a free trial"
          variant="solid"
        />
      </div>
    </nav>
  );
};
