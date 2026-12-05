import type { Metadata, Viewport } from "next";
import { defaultLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import Document from "@/components/layout/Document";
import NotFound from "@/components/sections/notFound/NotFound";

export const viewport: Viewport = {
    themeColor: "#22252D",
};

export async function generateMetadata(): Promise<Metadata> {
    const { notFound } = await getDictionary(defaultLocale);
    return { title: `${notFound.metaTitle} · Paulina Brzezina`, robots: { index: false } };
}

export default function GlobalNotFound() {
    return (
        <Document lang={defaultLocale}>
            <NotFound lang={defaultLocale} />
        </Document>
    );
}
