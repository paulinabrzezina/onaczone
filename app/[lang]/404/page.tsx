import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import NotFound from "@/components/sections/notFound/NotFound";

export async function generateMetadata({ params }: PageProps<"/[lang]/404">): Promise<Metadata> {
    const { lang } = await params;
    if (!hasLocale(lang)) return {};
    const dictionary = await getDictionary(lang);
    return { title: dictionary.notFound.metaTitle, robots: { index: false }, alternates: null };
}

export default async function NotFoundPage({ params }: PageProps<"/[lang]/404">) {
    const { lang } = await params;
    if (!hasLocale(lang)) notFound();

    return <NotFound lang={lang} />;
}
