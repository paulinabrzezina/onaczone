import type { Metadata, Viewport } from "next";
import { Inter, Roboto_Mono } from "next/font/google";
import "../styles/_globals.css";
import Nav from "@/components/layout/nav/Nav";
import { notFound } from "next/navigation";
import { hasLocale, localeHref } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  fallback: ["system-ui", "sans-serif"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin", "latin-ext"],
  fallback: ["ui-monospace", "monospace"],
});

export const viewport: Viewport = {
  themeColor: "#22252D",
};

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
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html
      lang={lang}
      className={`${inter.variable} ${robotoMono.variable} h-full scroll-pt-16 qhd:scroll-pt-20 antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-x-clip">
      <Nav lang={lang}/>
      {children}
      <Footer lang={lang} />
      <SmoothScroll />
      </body>
    </html>
  );
}
