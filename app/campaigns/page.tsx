import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Media from "@/components/Media";
import EmptyState from "@/components/EmptyState";
import { getCampaigns, getPage } from "@/lib/queries";

export const metadata: Metadata = { title: "Campaigns" };
export const revalidate = 60;

// Map cardSpan → column span for the asymmetric editorial grid (12-col).
const SPAN: Record<string, string> = {
  wide: "md:col-span-7",
  narrow: "md:col-span-5",
  full: "md:col-span-12",
};

export default async function CampaignsPage() {
  const [page, campaigns] = await Promise.all([
    getPage("campaigns"),
    getCampaigns(),
  ]);

  return (
    <>
      <PageHeader
        index={page?.eyebrow ?? "Index / 01 — Campaigns"}
        title={page?.title ?? "Campaigns"}
        lead={
          page?.lead ??
          "Brand platforms built end to end — concept, film, stills and out-of-home. Full films and extended edits are hosted externally and linked from each project."
        }
      />

      <section className="section-sm wrap">
        {campaigns.length === 0 ? (
          <EmptyState type="campaign" />
        ) : (
          <div className="grid gap-x-[var(--gutter)] gap-y-16 md:grid-cols-12">
            {campaigns.map((c, i) => (
              <article
                key={c.slug}
                className={`${SPAN[c.cardSpan ?? "wide"] ?? SPAN.wide} ${
                  i % 2 ? "md:mt-16" : ""
                } group`}
              >
                <Media
                  asset={c.featuredImage}
                  ratio={c.cardSpan === "narrow" ? "23" : "32"}
                  tag={c.category}
                  sizes="(max-width:768px) 100vw, 55vw"
                />
                <div className="mt-4 flex items-baseline justify-between">
                  <div>
                    <span className="eyebrow">
                      {c.category}
                      {c.year ? ` — ${c.year}` : ""}
                    </span>
                    <h2 className="h3">{c.title}</h2>
                  </div>
                  <span className="whitespace-nowrap group-hover:text-vermilion">
                    Case study →
                  </span>
                </div>
                {c.shortDescription && (
                  <p className="muted mt-3 max-w-[48ch]">{c.shortDescription}</p>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
