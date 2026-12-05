import type { MetadataRoute } from "next";
import { locales, localeHref } from "@/i18n/config";

const baseUrl = "https://onaczone.pl";
const languages = Object.fromEntries(locales.map((locale) => [locale, baseUrl + localeHref(locale)]));

export default function sitemap(): MetadataRoute.Sitemap {
    return locales.map((locale) => ({
        url: baseUrl + localeHref(locale),
        alternates: { languages },
    }));
}
