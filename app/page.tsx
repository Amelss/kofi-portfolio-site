import Link from "next/link";
import Marquee from "@/components/Marquee";
import Media from "@/components/Media";
import { getCampaigns } from "@/lib/queries";

export const revalidate = 60;

const DISCIPLINES = [
  { index: "00 / About", label: "About Me", href: "/about" },
  { index: "01 / Campaigns", label: "Campaigns", href: "/campaigns" },
  { index: "02 / Content", label: "Content Creation", href: "/content" },
  { index: "03 / Social", label: "Social Conception", href: "/social" },
  { index: "04 / Photography", label: "Photography", href: "/photography" },
];

export default async function HomePage() {
  const campaigns = (await getCampaigns()).slice(0, 2);

  return (
    <>
      {/* HERO */}
      <section className="wrap pt-28 md:pt-40">
        <h1 className="display-mega max-w-[14ch]">
          Images that <span className="italic-serif accent">move</span> people.
        </h1>
        <p className="lead muted mt-8 max-w-[52ch]">
          Multimedia artist &amp; creative director. I work at the seam between
          art direction and production — the idea and the image, held by the same
          pair of hands.
        </p>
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
          <p className="eyebrow">Introduction</p>
          <div>
            <h2 className="h2">
              A ten-year practice turning briefs into{" "}
              <span className="italic-serif accent">cultural moments</span> —
              across screen, feed and print.
            </h2>
            <Link
              href="/about"
              className="mt-6 inline-block border-b border-ink pb-1 hover:text-vermilion hover:border-vermilion"
            >
              More about me <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* DISCIPLINE TILES */}
      <section className="section-sm wrap">
        <div className="mb-8 flex items-end justify-between">
          <p className="eyebrow">Explore the work</p>
          <p className="eyebrow">05 — Disciplines</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {DISCIPLINES.map((d, i) => (
            <Link
              key={d.href}
              href={d.href}
              className={`group relative flex flex-col justify-end overflow-hidden bg-ink p-5 text-paper ${
                i < 3 ? "lg:col-span-2" : "lg:col-span-3"
              }`}
              style={{ aspectRatio: "4 / 5" }}
            >
              <span className="eyebrow !text-stone">{d.index}</span>
              <span className="h3 mt-1">{d.label}</span>
              <span
                aria-hidden
                className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full border border-paper/50 transition-colors group-hover:border-vermilion group-hover:bg-vermilion"
              >
                →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED WORK */}
      {campaigns.length > 0 && (
        <section className="section-sm wrap">
          <p className="eyebrow mb-8">Selected work</p>
          <div className="grid gap-10 md:grid-cols-2">
            {campaigns.map((c) => (
              <Link key={c.slug} href={`/campaigns`} className="group block">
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
          {[
            ["10+", "Years directing"],
            ["60+", "Projects shipped"],
            ["4", "Disciplines, one voice"],
          ].map(([num, label]) => (
            <div key={label}>
              <div className="display-mega !text-[clamp(2.5rem,6vw,4.5rem)]">
                {num}
              </div>
              <div className="muted mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
