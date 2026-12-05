import type { Locale } from "@/i18n/config";
import { noOrphans } from "@/i18n/typography";

export type Text = string | Record<Locale, string>;

export const text = (value: Text, lang: Locale) => noOrphans(typeof value === "string" ? value : value[lang]);
