import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import { getSiteSettings, getPage } from "@/lib/queries";

export const metadata: Metadata = { title: "Contact" };
export const revalidate = 60;

export default async function ContactPage() {
  const [page, settings] = await Promise.all([
    getPage("contact"),
    getSiteSettings(),
  ]);

  return (
    <>
      <PageHeader
        index={page?.eyebrow ?? "Index / 05 — Contact"}
        title={page?.title ?? "Let's talk"}
        lead={
          page?.lead ??
          "Commissions, direction and collaborations. Tell me about the project — the shape of the idea is enough to start."
        }
      />

      <section className="section-sm wrap">
        <div className="grid gap-12 md:grid-cols-[1fr_1fr]">
          <div className="space-y-8">
            <div>
              <p className="eyebrow">Email</p>
              <a
                href={`mailto:${settings?.email ?? "hello@kofikweiarmah.example"}`}
                className="h3 hover:text-vermilion"
              >
                {settings?.email ?? "hello@kofikweiarmah.example"}
              </a>
            </div>
            {!!settings?.locations?.length && (
              <div>
                <p className="eyebrow">Based</p>
                <p className="h3">{settings.locations.join(" · ")}</p>
              </div>
            )}
            {!!settings?.socialLinks?.length && (
              <div>
                <p className="eyebrow">Elsewhere</p>
                <ul className="mt-2 space-y-1">
                  {settings.socialLinks.map((s) => (
                    <li key={s.label}>
                      <a href={s.url} rel="noopener" className="hover:text-vermilion">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
