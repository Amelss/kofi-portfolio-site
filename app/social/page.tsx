import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Media from "@/components/Media";
import EmptyState from "@/components/EmptyState";
import { getSocialConcepts, getPage } from "@/lib/queries";

export const metadata: Metadata = { title: "Social Conception" };
export const revalidate = 60;

export default async function SocialPage() {
  const [page, concepts] = await Promise.all([
    getPage("social"),
    getSocialConcepts(),
  ]);

  return (
    <>
      <PageHeader
        index={page?.eyebrow ?? "Index / 03 — Social Conception"}
        title={
          page?.title ?? (
            <>
              Social, <span className="italic-serif accent">conceived</span>
            </>
          )
        }
        lead={
          page?.lead ??
          "Not a wall of screenshots — the thinking behind the feed. Each concept shows the idea, then the execution: how it lives as posts, stories and series."
        }
      />

      <section className="section-sm wrap space-y-20">
        {concepts.length === 0 ? (
          <EmptyState type="socialConcept" />
        ) : (
          concepts.map((concept, idx) => (
            <article key={concept.slug}>
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <span className="eyebrow">
                    Concept {String(idx + 1).padStart(2, "0")} — {concept.category}
                  </span>
                  <h2 className="h2">{concept.title}</h2>
                </div>
                {concept.externalLinks?.[0] && (
                  <a
                    href={concept.externalLinks[0].url}
                    rel="noopener"
                    className="pill"
                  >
                    {concept.externalLinks[0].label}
                  </a>
                )}
              </div>
              {concept.intro && (
                <p className="lead muted mt-4 max-w-[60ch]">{concept.intro}</p>
              )}

              {/* grid / stories variants render as a square grid; feed can be
                  refined later with the post chrome from the prototype. */}
              {!!concept.posts?.length && (
                <div
                  className={`mt-8 grid gap-3 ${
                    concept.layoutVariant === "stories"
                      ? "grid-cols-2 md:grid-cols-4"
                      : "grid-cols-3"
                  }`}
                >
                  {concept.posts.map((post, i) => (
                    <Media
                      key={i}
                      asset={post.image}
                      ratio={concept.layoutVariant === "stories" ? "23" : "11"}
                      rounded={concept.layoutVariant === "stories"}
                      sizes="(max-width:768px) 33vw, 20vw"
                    />
                  ))}
                </div>
              )}
            </article>
          ))
        )}
      </section>
    </>
  );
}
