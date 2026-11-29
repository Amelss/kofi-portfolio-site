import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

/**
 * On-demand revalidation endpoint for Contentful.
 *
 * Point a Contentful webhook (publish/unpublish of Entry & Asset) at:
 *   POST https://<your-domain>/api/revalidate
 *   header  x-vercel-reval-key: <REVALIDATE_SECRET>   (or ?secret=<REVALIDATE_SECRET>)
 *
 * It refreshes every route under the root layout immediately, so published
 * changes appear within a couple of seconds instead of waiting for the 60s
 * ISR window — no full redeploy needed.
 */
export async function POST(req: NextRequest) {
  const secret =
    req.headers.get("x-vercel-reval-key") ??
    req.nextUrl.searchParams.get("secret");

  if (!process.env.REVALIDATE_SECRET) {
    return NextResponse.json(
      { revalidated: false, message: "REVALIDATE_SECRET is not set on the server." },
      { status: 500 }
    );
  }
  if (secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json(
      { revalidated: false, message: "Invalid secret." },
      { status: 401 }
    );
  }

  // Revalidate the whole site (layout scope covers all routes).
  revalidatePath("/", "layout");

  return NextResponse.json({ revalidated: true, now: Date.now() });
}

// A GET is handy for a quick "is it alive?" check in the browser.
export async function GET() {
  return NextResponse.json({
    ok: true,
    message: "POST here with the revalidation secret to refresh the site.",
  });
}
