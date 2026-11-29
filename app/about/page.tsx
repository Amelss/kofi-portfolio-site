import type { Metadata } from "next";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import PageHeader from "@/components/PageHeader";
import Media from "@/components/Media";
import { getAboutPage } from "@/lib/queries";

export const metadata: Metadata = { title: "About" };
export const revalidate = 60;

export default async function AboutPage() {
  const about = await getAboutPage();
  const name = about?.displayName ?? "Kofi Kwei-Armah";

  return (
    <>
      <PageHeader
        index="Index / 00 — About"
        title={name}
        lead={
          about?.introLead ??
          "Multimedia artist & creative director. I make work that sits between art direction and production — the idea and the image, held by the same pair of hands."
        }
      />

      {/* PORTRAIT + BIO */}
      <section className="section wrap">
        <div className="grid gap-10 md:grid-cols-[1fr_1fr]">
          <Media asset={about?.portrait} ratio="45" sizes="(max-width:768px) 100vw, 50vw" />
          <div>
            <p className="eyebrow">Biography</p>
            <div className="prose-cf mt-4 space-y-5">
              {about?.biography ? (
                documentToReactComponents(about.biography)
              ) : (
                <p className="muted">
                  {/* TODO: populate `biography` (rich text) in Contentful. */}
                  Biography coming from Contentful.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* DETAIL IMAGES */}
      {!!about?.detailImages?.length && (
        <section className="section-sm wrap">
          <div className="grid gap-6 md:grid-cols-2">
            {about.detailImages.map((img, i) => (
              <Media key={i} asset={img} ratio={i % 2 ? "32" : "11"} />
            ))}
          </div>
        </section>
      )}

      {/* APPROACH */}
      {!!about?.approach?.length && (
        <section className="section theme-dark">
          <div className="wrap">
            <p className="eyebrow !text-stone">How I work</p>
            <div className="mt-10 grid gap-10 md:grid-cols-3">
              {about.approach.map((a) => (
                <div key={a.index}>
                  <span className="display-mega accent !text-5xl">{a.index}</span>
                  <h3 className="h3 mt-3">{a.title}</h3>
                  <p className="muted mt-2">{a.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CAPABILITIES */}
      {!!about?.capabilities?.length && (
        <section className="section wrap">
          <p className="eyebrow">Capabilities</p>
          <ul className="mt-6 border-t border-line">
            {about.capabilities.map((cap) => (
              <li
                key={cap}
                className="h3 border-b border-line py-4"
              >
                {cap}
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
