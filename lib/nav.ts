import type { NavItem } from "@/types/contentful";

/** Default primary navigation — used when siteSettings has no navigation set. */
export const DEFAULT_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Campaigns", href: "/campaigns" },
  { label: "Content", href: "/content" },
  { label: "Social", href: "/social" },
  { label: "Photography", href: "/photography" },
  { label: "Contact", href: "/contact" },
];

export const SITE_NAME = "Kofi Kwei-Armah";
