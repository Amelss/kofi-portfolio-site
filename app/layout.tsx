import type { Metadata } from "next";
import { Fraunces, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ConfigNotice from "@/components/ConfigNotice";
import { getSiteSettings } from "@/lib/queries";
import { DEFAULT_NAV, SITE_NAME } from "@/lib/nav";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

// ISR: regenerate at most once per minute so published Contentful changes
// appear on the live site without a manual redeploy.
export const revalidate = 60;

export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME} — Multimedia Artist & Creative Director`,
    template: `%s — ${SITE_NAME}`,
  },
  description:
    "Portfolio of Kofi Kwei-Armah — multimedia artist and creative director. Campaigns, content, social, photography.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();
  const siteName = settings?.siteTitle ?? SITE_NAME;
  const nav = settings?.navigation?.length ? settings.navigation : DEFAULT_NAV;

  return (
    <html lang="en" className={`${fraunces.variable} ${spaceGrotesk.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <ConfigNotice />
        <SiteHeader siteName={siteName} nav={nav} />
        <main id="main">{children}</main>
        <SiteFooter siteName={siteName} nav={nav} settings={settings} />
      </body>
    </html>
  );
}
