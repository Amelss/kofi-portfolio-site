import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Marquee from "@/components/Marquee";
import Media from "@/components/Media";
import EmptyState from "@/components/EmptyState";
import { getPhotoSeries, getPage } from "@/lib/queries";
import type { PhotoRatio } from "@/types/contentful";

export const metadata: Metadata = { title: "Photography" };
export const revalidate = 60;

const RATIO_KEY: Record<PhotoRatio, string> = {
  "3:2": "32",
  "2:3": "23",
  "1:1": "11",
  "16:9": "169",
};

export default async function PhotographyPage() {
  const [page, series] = await Promise.all([
    getPage("photography"),
    getPhotoSeries(),
  ]);
  const featured = series.find((s) => s.featured) ?? series[0];
  const rest = series.filter((s) => s !== featured);

  return (
    <>
      <PageHeader
        index={page?.eyebrow ?? "Index / 04 — Photography"}
        title={page?.title ?? "Photography"}
        lead={
          page?.lead ??
          "Stills as their own discipline — portrait, editorial, fashion and documentary. The frame first: what's in it, what's left out, and the light that holds it together."
        }
      />

      {series.length === 0 ? (
        <section className="section-sm wrap">
          <EmptyState type="photoSeries" />
        </section>
      ) : (
        <>
          {/* FEATURE */}
          {featured?.gallery?.[0] && (
            <section className="section-sm wrap">
              <Media
                asset={featured.gallery[0].image}
                ratio="169"
                tag={`${featured.category ?? "Editorial"}${featured.year ? ` · ${featured.year}` : ""}`}
                sizes="100vw"
              />
            </section>
          )}

          <Marquee
            items={[
              "Portrait",
              "Editorial",
              "Fashion",
              "Documentary",
              "Still Life",
              "On Set",
            ]}
          />

          {/* SERIES */}
          <section className="section-sm wrap space-y-20">
            {rest.map((s) => (
              <article key={s.slug}>
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <span className="eyebrow">
                      {s.category} {s.year ? `— ${s.year}` : ""}
                    </span>
                    <h2 className="h2">{s.title}</h2>
                  </div>
                  {s.externalLinks?.[0] && (
                    <a href={s.externalLinks[0].url} rel="noopener" className="pill">
                      {s.externalLinks[0].label}
                    </a>
                  )}
                </div>
                {s.intro && <p className="lead muted mt-4 max-w-[60ch]">{s.intro}</p>}

                {!!s.gallery?.length && (
                  <div className="mt-8 grid grid-cols-3 gap-3">
                    {s.gallery.map((photo, i) => (
                      <Media
                        key={i}
                        asset={photo.image}
                        ratio={photo.ratio ? RATIO_KEY[photo.ratio] : "11"}
                        sizes="(max-width:768px) 33vw, 25vw"
                      />
                    ))}
                  </div>
                )}
              </article>
            ))}
          </section>
        </>
      )}
    </>
  );
}
