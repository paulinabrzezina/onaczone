import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import NumberItem from "@/components/sections/numbers/NumberItem";
import YearsSince from "@/components/sections/numbers/YearsSince";

const careerStart = 2012;

export default async function Numbers({ lang }: { lang: Locale }) {
    const { numbers } = await getDictionary(lang);
    const currentYear = new Date().getFullYear();

    return (
        <section aria-label={numbers.label}>
            <ul className="container grid grid-cols-2 gap-x-4 gap-y-8 medium:grid-cols-4 medium:gap-10 qhd:gap-14">
                <NumberItem
                    value={<YearsSince since={careerStart} fallback={currentYear} lang={lang} forms={numbers.experience.forms} />}
                    label={numbers.experience.label}
                />
                {numbers.items.map((item) => (
                    <NumberItem key={item.value} value={item.value} label={item.label} />
                ))}
            </ul>
        </section>
    );
}
