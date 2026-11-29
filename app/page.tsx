import Link from "next/link";
import Image from "next/image";
import Marquee from "@/components/Marquee";
import Media from "@/components/Media";
import {
  getHomePage,
  getCampaigns,
  getAboutPage,
  getContentProjects,
  getPhotoSeries,
} from "@/lib/queries";
import type { ImageAsset } from "@/types/contentful";

export const revalidate = 60;

/** Wrap the highlighted word of the hero heading in the accent style. */
function Heading({ text, highlight }: { text: string; highlight?: string }) {
  if (!highlight || !text.includes(highlight)) return <>{text}</>;
  const [before, after] = text.split(highlight);
  return (
    <>
      {before}
      <span className="italic-serif accent">{highlight}</span>
      {after}
    </>
  );
}

export default async function HomePage() {
  const [home, campaigns, about, projects, series] = await Promise.all([
    getHomePage(),
    getCampaigns(),
    getAboutPage(),
    getContentProjects(),
    getPhotoSeries(),
  ]);

  // Fallbacks so the page renders before the Home Page entry exists.
  const heroHeading = home?.heroHeading ?? "Images that move people.";
  const heroHighlight = home?.heroHighlight ?? "move";
  const heroSubtitle =
    home?.heroSubtitle ??
    "Multimedia artist & creative director. I work at the seam between art direction and production — the idea and the image, held by the same pair of hands.";
  const introEyebrow = home?.introEyebrow ?? "Introduction";
  const introHeading =
    home?.introHeading ??
    "A ten-year practice turning briefs into cultural moments — across screen, feed and print.";
  const introLinkLabel = home?.introLinkLabel ?? "More about me";
  const stats =
    home?.stats && home.stats.length
      ? home.stats
      : [
          { value: "10+", label: "Years directing" },
          { value: "60+", label: "Projects shipped" },
          { value: "4", label: "Disciplines, one voice" },
        ];

  const featuredSeries = series.find((s) => s.featured) ?? series[0];

  // Discipline tiles pull a representative photo from each section's content,
  // so they're filled with real imagery and stay in sync with the CMS.
  const disciplines: {
    index: string;
    label: string;
    href: string;
    image?: ImageAsset | null;
  }[] = [
    { index: "00 / About", label: "About Me", href: "/about", image: about?.portrait },
    { index: "01 / Campaigns", label: "Campaigns", href: "/campaigns", image: campaigns[0]?.featuredImage },
    { index: "02 / Content", label: "Content Creation", href: "/content", image: projects[0]?.posterImage },
    { index: "03 / Social", label: "Social Conception", href: "/social", image: campaigns[1]?.featuredImage },
    { index: "04 / Photography", label: "Photography", href: "/photography", image: featuredSeries?.gallery?.[0]?.image },
  ];

  const featured = campaigns.slice(0, 2);

  return (
    <>
      {/* HERO */}
      <section className="wrap pt-28 md:pt-40">
        <h1 className="display-mega max-w-[14ch]">
          <Heading text={heroHeading} highlight={heroHighlight} />
        </h1>
        <p className="lead muted mt-8 max-w-[52ch]">{heroSubtitle}</p>
        {home?.heroImage && (
          <div className="mt-12">
            <Media asset={home.heroImage} ratio="169" sizes="100vw" />
          </div>
        )}
      </section>

      <div className="mt-20">
        <Marquee
          items={[
            "Art Direction",
            "Campaigns",
            "Film & Motion",
            "Social Concepts",
            "Photography",
            "Content Systems",
          ]}
        />
      </div>

      {/* INTRO */}
      <section className="section wrap">
        <div className="grid gap-10 md:grid-cols-[0.5fr_1fr]">
          <p className="eyebrow">{introEyebrow}</p>
          <div>
            <h2 className="h2">{introHeading}</h2>
            <Link
              href="/about"
              className="mt-6 inline-block border-b border-ink pb-1 hover:text-vermilion hover:border-vermilion"
            >
              {introLinkLabel} <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* DISCIPLINE TILES (photo-backed) */}
      <section className="section-sm wrap">
        <div className="mb-8 flex items-end justify-between">
          <p className="eyebrow">Explore the work</p>
          <p className="eyebrow">05 — Disciplines</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {disciplines.map((d, i) => (
            <Link
              key={d.href}
              href={d.href}
              className={`group relative flex flex-col justify-end overflow-hidden bg-ink p-5 text-paper ${
                i < 3 ? "lg:col-span-2" : "lg:col-span-3"
              }`}
              style={{ aspectRatio: "4 / 5" }}
            >
              {d.image && (
                <Image
                  src={d.image.url}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover opacity-70 transition-transform duration-700 group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              <span className="relative z-10 eyebrow !text-stone">{d.index}</span>
              <span className="relative z-10 h3 mt-1">{d.label}</span>
              <span
                aria-hidden
                className="absolute right-5 top-5 z-10 grid h-10 w-10 place-items-center rounded-full border border-paper/50 transition-colors group-hover:border-vermilion group-hover:bg-vermilion"
              >
                →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED WORK */}
      {featured.length > 0 && (
        <section className="section-sm wrap">
          <p className="eyebrow mb-8">Selected work</p>
          <div className="grid gap-10 md:grid-cols-2">
            {featured.map((c) => (
              <Link key={c.slug} href="/campaigns" className="group block">
                <Media asset={c.featuredImage} ratio="32" tag={c.category} />
                <div className="mt-4 flex items-baseline justify-between">
                  <div>
                    <span className="eyebrow">
                      {c.category} {c.year ? `— ${c.year}` : ""}
                    </span>
                    <h3 className="h3">{c.title}</h3>
                  </div>
                  <span className="group-hover:text-vermilion">View →</span>
                </div>
                {c.shortDescription && (
                  <p className="muted mt-3">{c.shortDescription}</p>
                )}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* STATS */}
      <section className="section-sm wrap">
        <div className="grid gap-8 border-t border-line pt-10 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="display-mega !text-[clamp(2.5rem,6vw,4.5rem)]">
                {s.value}
              </div>
              <div className="muted mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
