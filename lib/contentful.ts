import { createClient, type ContentfulClientApi } from "contentful";

/**
 * Contentful client factory.
 *
 * Uses the Delivery API by default and the Preview API when
 * CONTENTFUL_PREVIEW=true (so drafts show up in local dev).
 *
 * `isContentfulConfigured` lets pages render graceful empty states before
 * the keys are added to .env.local — so `npm run dev` works immediately.
 */

const space = process.env.CONTENTFUL_SPACE_ID;
const environment = process.env.CONTENTFUL_ENVIRONMENT || "master";
const deliveryToken = process.env.CONTENTFUL_DELIVERY_TOKEN;
const previewToken = process.env.CONTENTFUL_PREVIEW_TOKEN;
const usePreview = process.env.CONTENTFUL_PREVIEW === "true";

export const isContentfulConfigured = Boolean(
  space && (usePreview ? previewToken : deliveryToken)
);

let client: ContentfulClientApi<undefined> | null = null;

export function getClient(): ContentfulClientApi<undefined> | null {
  if (!isContentfulConfigured) return null;
  if (client) return client;

  client = createClient({
    space: space as string,
    environment,
    accessToken: (usePreview ? previewToken : deliveryToken) as string,
    host: usePreview ? "preview.contentful.com" : "cdn.contentful.com",
  });

  return client;
}
