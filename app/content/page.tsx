import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Media from "@/components/Media";
import EmptyState from "@/components/EmptyState";
import { getContentProjects, getPage } from "@/lib/queries";

export const metadata: Metadata = { title: "Content Creation" };
export const revalidate = 60;

export default async function ContentPage() {
  const [page, projects] = await Promise.all([
    getPage("content"),
    getContentProjects(),
  ]);
  const [feature, ...rest] = projects;

  return (
    <>
      <PageHeader
        index={page?.eyebrow ?? "Index / 02 — Content Creation"}
        title={page?.title ?? "Content Creation"}
        lead={
          page?.lead ??
          "Episodic and short-form built for the platform it lives on — directed, shot and cut. Full edits are hosted externally and linked per project."
        }
      />

      <section className="section-sm wrap">
        {projects.length === 0 ? (
          <EmptyState type="contentProject" />
        ) : (
          <>
            {feature && (
              <article className="group">
                <Media
                  asset={feature.posterImage}
                  ratio="169"
                  tag={feature.duration ? `Film · ${feature.duration}` : "Film"}
                  sizes="100vw"
                />
                <div className="mt-4 flex items-baseline justify-between">
                  <div>
                    <span className="eyebrow">
                      {feature.category}
                      {feature.year ? ` — ${feature.year}` : ""}
                    </span>
                    <h2 className="h2">{feature.title}</h2>
                  </div>
                </div>
                {feature.description && (
                  <p className="muted mt-3 max-w-[60ch]">{feature.description}</p>
                )}
              </article>
            )}

            {rest.length > 0 && (
              <div className="mt-16 grid gap-10 md:grid-cols-3">
                {rest.map((p) => (
                  <article key={p.slug} className="group">
                    <Media
                      asset={p.posterImage}
                      ratio="169"
                      tag={p.duration}
                      sizes="(max-width:768px) 100vw, 33vw"
                    />
                    <h3 className="h3 mt-3">{p.title}</h3>
                    {p.description && (
                      <p className="muted mt-2">{p.description}</p>
                    )}
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </section>
    </>
  );
}
