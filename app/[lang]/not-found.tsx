import type { Metadata } from "next";
import { headers } from "next/headers";
import { defaultLocale, hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import NotFound from "@/components/sections/notFound/NotFound";

const getLocale = async () => {
    const locale = (await headers()).get("x-locale") ?? "";
    return hasLocale(locale) ? locale : defaultLocale;
};

export async function generateMetadata(): Promise<Metadata> {
    const { notFound } = await getDictionary(await getLocale());
    return { title: notFound.metaTitle };
}

export default async function NotFoundPage() {
    return <NotFound lang={await getLocale()} />;
}
