import "server-only";
import type { Locale } from "@/i18n/config";
import { noOrphansDeep } from "@/i18n/typography";

const dictionaries = {
    pl: () => import("./dictionaries/pl.json").then((m) => m.default),
    en: () => import("./dictionaries/en.json").then((m) => m.default),
} satisfies Record<Locale, unknown>;

export const getDictionary = async (locale: Locale) => noOrphansDeep(await dictionaries[locale]());
