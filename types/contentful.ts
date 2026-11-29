import type { Document } from "@contentful/rich-text-types";

/**
 * Domain types the UI consumes. These mirror the Contentful content model
 * recommended in the prototype's docs/component-design-inventory.md.
 * lib/queries.ts maps raw Contentful entries into these shapes.
 */

export interface ImageAsset {
  url: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface ExternalLink {
  label: string;
  url: string;
  kind?: "drive" | "vimeo" | "behance" | "instagram" | "other";
}

export interface SocialLink {
  label: string;
  url: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteSettings {
  siteTitle: string;
  tagline?: string;
  email?: string;
  locations?: string[];
  socialLinks?: SocialLink[];
  footerBlurb?: string;
  navigation?: NavItem[];
}

export interface ApproachItem {
  index: string;
  title: string;
  body: string;
}

export interface AboutPage {
  displayName: string;
  role?: string;
  introLead?: string;
  biography?: Document | null;
  portrait?: ImageAsset | null;
  detailImages?: ImageAsset[];
  approach?: ApproachItem[];
  capabilities?: string[];
}

export type CardSpan = "wide" | "narrow" | "full";

export interface Campaign {
  title: string;
  slug: string;
  category?: string;
  year?: string;
  cardSpan?: CardSpan;
  shortDescription?: string;
  featuredImage?: ImageAsset | null;
  gallery?: ImageAsset[];
  heroVideoUrl?: string;
  brief?: string;
  idea?: Document | null;
  externalLinks?: ExternalLink[];
  order?: number;
}

export interface ContentProject {
  title: string;
  slug: string;
  category?: string;
  year?: string;
  duration?: string;
  description?: string;
  posterImage?: ImageAsset | null;
  videoUrl?: string;
  order?: number;
}

export interface SocialPost {
  image?: ImageAsset | null;
  handle?: string;
  caption?: string;
  stats?: string;
}

export type SocialLayout = "feed" | "grid" | "stories";

export interface SocialConcept {
  title: string;
  slug: string;
  category?: string;
  layoutVariant?: SocialLayout;
  intro?: string;
  posts?: SocialPost[];
  externalLinks?: ExternalLink[];
  order?: number;
}

export type PhotoRatio = "3:2" | "2:3" | "1:1" | "16:9";
export type PhotoCategory =
  | "portrait"
  | "editorial"
  | "fashion"
  | "documentary"
  | "still-life";

export interface Photograph {
  image: ImageAsset;
  caption?: string;
  category?: PhotoCategory;
  ratio?: PhotoRatio;
  cardSpan?: "wide" | "narrow";
  order?: number;
}

export interface PhotoSeries {
  title: string;
  slug: string;
  category?: PhotoCategory;
  year?: string;
  theme?: "light" | "dark";
  intro?: string;
  featured?: boolean;
  gallery?: Photograph[];
  externalLinks?: ExternalLink[];
  order?: number;
}

export interface Stat {
  value: string;
  label: string;
}

export interface HomePage {
  heroHeading: string;
  heroHighlight?: string;
  heroSubtitle?: string;
  heroImage?: ImageAsset | null;
  introEyebrow?: string;
  introHeading?: string;
  introLinkLabel?: string;
  stats?: Stat[];
}

/** Editable page-level copy (keyed by slug) for the section pages. */
export interface PageContent {
  slug: string;
  eyebrow?: string;
  title?: string;
  lead?: string;
  heroImage?: ImageAsset | null;
}
