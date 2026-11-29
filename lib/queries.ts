import { getClient } from "@/lib/contentful";
import type {
  AboutPage,
  Campaign,
  ContentProject,
  ImageAsset,
  PhotoSeries,
  Photograph,
  SiteSettings,
  SocialConcept,
} from "@/types/contentful";

/**
 * Contentful content-type IDs. These must match the IDs in your space
 * (Contentful → Content model → each type → "Api Identifier").
 * Adjust here if your IDs differ from the recommended model.
 */
export const CONTENT_TYPES = {
  siteSettings: "siteSettings",
  aboutPage: "aboutPage",
  campaign: "campaign",
  contentProject: "contentProject",
  socialConcept: "socialConcept",
  photoSeries: "photoSeries",
  photograph: "photograph",
} as const;

/* -------------------------------------------------------------------------- */
/* mappers                                                                    */
/* -------------------------------------------------------------------------- */

// Raw Contentful entries are untyped here (no generated types yet), so we
// read fields defensively and map into the domain types the UI consumes.
/* eslint-disable @typescript-eslint/no-explicit-any */

function mapAsset(asset: any): ImageAsset | null {
  const file = asset?.fields?.file;
  if (!file?.url) return null;
  const image = file.details?.image;
  return {
    url: file.url.startsWith("//") ? `https:${file.url}` : file.url,
    alt: asset.fields.description || asset.fields.title || "",
    width: image?.width,
    height: image?.height,
  };
}

function mapAssets(list: any): ImageAsset[] {
  if (!Array.isArray(list)) return [];
  return list.map(mapAsset).filter(Boolean) as ImageAsset[];
}

function mapPhotograph(entry: any): Photograph | null {
  const image = mapAsset(entry?.fields?.image);
  if (!image) return null;
  return {
    image,
    caption: entry.fields.caption,
    category: entry.fields.category,
    ratio: entry.fields.ratio,
    cardSpan: entry.fields.cardSpan,
    order: entry.fields.order,
  };
}

/* -------------------------------------------------------------------------- */
/* queries — each returns a graceful fallback when Contentful isn't configured */
/* -------------------------------------------------------------------------- */

export async function getSiteSettings(): Promise<SiteSettings | null> {
  const client = getClient();
  if (!client) return null;
  const res = await client.getEntries({
    content_type: CONTENT_TYPES.siteSettings,
    limit: 1,
  });
  const f = res.items[0]?.fields as any;
  if (!f) return null;
  return {
    siteTitle: f.siteTitle,
    tagline: f.tagline,
    email: f.email,
    locations: f.locations,
    socialLinks: f.socialLinks,
    footerBlurb: f.footerBlurb,
    navigation: f.navigation,
  };
}

export async function getAboutPage(): Promise<AboutPage | null> {
  const client = getClient();
  if (!client) return null;
  const res = await client.getEntries({
    content_type: CONTENT_TYPES.aboutPage,
    limit: 1,
    include: 3,
  });
  const f = res.items[0]?.fields as any;
  if (!f) return null;
  return {
    displayName: f.displayName,
    role: f.role,
    introLead: f.introLead,
    biography: f.biography ?? null,
    portrait: mapAsset(f.portrait),
    detailImages: mapAssets(f.detailImages),
    approach: f.approach,
    capabilities: f.capabilities,
  };
}

export async function getCampaigns(): Promise<Campaign[]> {
  const client = getClient();
  if (!client) return [];
  const res = await client.getEntries({
    content_type: CONTENT_TYPES.campaign,
    order: ["fields.order"],
    include: 2,
  });
  return res.items.map((item) => {
    const f = item.fields as any;
    return {
      title: f.title,
      slug: f.slug,
      category: f.category,
      year: f.year,
      cardSpan: f.cardSpan,
      shortDescription: f.shortDescription,
      featuredImage: mapAsset(f.featuredImage),
      gallery: mapAssets(f.gallery),
      heroVideoUrl: f.heroVideoUrl,
      brief: f.brief,
      idea: f.idea ?? null,
      externalLinks: f.externalLinks,
      order: f.order,
    } satisfies Campaign;
  });
}

export async function getContentProjects(): Promise<ContentProject[]> {
  const client = getClient();
  if (!client) return [];
  const res = await client.getEntries({
    content_type: CONTENT_TYPES.contentProject,
    order: ["fields.order"],
    include: 2,
  });
  return res.items.map((item) => {
    const f = item.fields as any;
    return {
      title: f.title,
      slug: f.slug,
      category: f.category,
      year: f.year,
      duration: f.duration,
      description: f.description,
      posterImage: mapAsset(f.posterImage),
      videoUrl: f.videoUrl,
      order: f.order,
    } satisfies ContentProject;
  });
}

export async function getSocialConcepts(): Promise<SocialConcept[]> {
  const client = getClient();
  if (!client) return [];
  const res = await client.getEntries({
    content_type: CONTENT_TYPES.socialConcept,
    order: ["fields.order"],
    include: 3,
  });
  return res.items.map((item) => {
    const f = item.fields as any;
    return {
      title: f.title,
      slug: f.slug,
      category: f.category,
      layoutVariant: f.layoutVariant,
      intro: f.intro,
      posts: Array.isArray(f.posts)
        ? f.posts.map((p: any) => ({
            image: mapAsset(p?.fields?.image ?? p?.image),
            handle: p?.fields?.handle ?? p?.handle,
            caption: p?.fields?.caption ?? p?.caption,
            stats: p?.fields?.stats ?? p?.stats,
          }))
        : [],
      externalLinks: f.externalLinks,
      order: f.order,
    } satisfies SocialConcept;
  });
}

export async function getPhotoSeries(): Promise<PhotoSeries[]> {
  const client = getClient();
  if (!client) return [];
  const res = await client.getEntries({
    content_type: CONTENT_TYPES.photoSeries,
    order: ["fields.order"],
    include: 3,
  });
  return res.items.map((item) => {
    const f = item.fields as any;
    return {
      title: f.title,
      slug: f.slug,
      category: f.category,
      year: f.year,
      theme: f.theme,
      intro: f.intro,
      featured: f.featured,
      gallery: Array.isArray(f.gallery)
        ? (f.gallery.map(mapPhotograph).filter(Boolean) as Photograph[])
        : [],
      externalLinks: f.externalLinks,
      order: f.order,
    } satisfies PhotoSeries;
  });
}
