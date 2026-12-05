import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { defaultLocale, hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import Document from "@/components/layout/Document";
import NotFound from "@/components/sections/notFound/NotFound";

const getLocale = async () => {
    const locale = (await headers()).get("x-locale") ?? "";
    return hasLocale(locale) ? locale : defaultLocale;
};

export const viewport: Viewport = {
    themeColor: "#22252D",
};

export async function generateMetadata(): Promise<Metadata> {
    const { notFound } = await getDictionary(await getLocale());
    return { title: `${notFound.metaTitle} · Paulina Brzezina` };
}

export default async function GlobalNotFound() {
    const lang = await getLocale();

    return (
        <Document lang={lang}>
            <NotFound lang={lang} />
        </Document>
    );
}
