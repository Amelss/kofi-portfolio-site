import Link from "next/link";
import type { NavItem, SiteSettings } from "@/types/contentful";

export default function SiteFooter({
  siteName,
  nav,
  settings,
}: {
  siteName: string;
  nav: NavItem[];
  settings: SiteSettings | null;
}) {
  const year = new Date().getFullYear();
  const blurb =
    settings?.footerBlurb ??
    `${siteName} is a multimedia artist & creative director. Available for commissions, direction and consulting.`;
  const socials = settings?.socialLinks ?? [
    { label: "Instagram ↗", url: "#" },
    { label: "Behance ↗", url: "#" },
    { label: "Vimeo ↗", url: "#" },
  ];

  return (
    <footer className="theme-dark section-sm">
      <div className="wrap">
        <p className="eyebrow !text-stone">Let&rsquo;s make something</p>
        <p className="mt-4">
          <Link href="/contact" className="h1 hover:text-vermilion">
            Start a project <span aria-hidden>→</span>
          </Link>
        </p>

        <div className="mt-16 grid gap-10 border-t border-line-dark pt-10 md:grid-cols-3">
          <div>
            <h4 className="eyebrow !text-stone">Studio</h4>
            <p className="muted mt-3 max-w-[34ch]">{blurb}</p>
          </div>
          <div>
            <h4 className="eyebrow !text-stone">Navigate</h4>
            <ul className="mt-3 space-y-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-vermilion">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="eyebrow !text-stone">Elsewhere</h4>
            <ul className="mt-3 space-y-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.url} rel="noopener" className="hover:text-vermilion">
                    {s.label}
                  </a>
                </li>
              ))}
              {settings?.email && (
                <li>
                  <a href={`mailto:${settings.email}`} className="hover:text-vermilion">
                    {settings.email}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-2 text-xs text-stone md:flex-row">
          <span>© {year} {siteName}</span>
          <span>Portfolio · {siteName}</span>
        </div>
      </div>
    </footer>
  );
}
