"use client";

import type { Locale } from "@/i18n/config";
import { useCurrentYear } from "@/components/ui/CurrentYear";

type Props = {
    since: number;
    fallback: number;
    lang: Locale;
    forms: Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };
};

export default function YearsSince({ since, fallback, lang, forms }: Props) {
    const years = useCurrentYear(fallback) - since;
    const form = forms[new Intl.PluralRules(lang).select(years)] ?? forms.other;

    return form.replace("{n}", String(years));
}
