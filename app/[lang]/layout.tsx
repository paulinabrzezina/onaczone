import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { hasLocale, localeHref, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import Document from "@/components/layout/Document";

export const viewport: Viewport = {
  themeColor: "#22252D",
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = await getDictionary(lang);
  const url = localeHref(lang);

  return {
    metadataBase: new URL("https://onaczone.pl"),
    title: { default: meta.title, template: "%s · Paulina Brzezina" },
    description: meta.description,
    authors: [{ name: "Paulina Brzezina" }],
    alternates: {
      canonical: url,
      languages: { pl: localeHref("pl"), en: localeHref("en"), "x-default": localeHref("en") },
    },
    openGraph: {
      type: "website",
      url,
      siteName: "Paulina Brzezina",
      title: meta.title,
      description: meta.description,
      locale: meta.locale,
      images: [{ url: `/${lang}/og.png`, width: 1200, height: 630, alt: meta.ogAlt }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return <Document lang={lang}>{children}</Document>;
}
