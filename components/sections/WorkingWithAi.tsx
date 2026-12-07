import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import Heading from "@/components/ui/Heading";

export default async function WorkingWithAi({ lang }: { lang: Locale }) {
    const { ai } = await getDictionary(lang);

    return (
        <section id="ai" aria-labelledby="ai-heading" className="section-space">
            <div className="container">
                <Heading id="ai-heading" eyebrow={ai.eyebrow} className="mb-4 qhd:mb-5">{ai.title}</Heading>
                <p className="lead mb-10 max-w-160 text-muted tablet:mb-14 qhd:mb-16 qhd:max-w-200">
                    {ai.lead} <span className="text-main">{ai.leadAccent}</span>
                </p>
                <ul>
                    {ai.items.map((item, index) => (
                        <li
                            key={item.title}
                            className="grid gap-y-2 border-t border-line py-7 last:border-b tablet:grid-cols-[3rem_14rem_minmax(0,1fr)] tablet:items-baseline tablet:gap-x-8 big:grid-cols-[3rem_16rem_minmax(0,1fr)] big:gap-x-10 qhd:grid-cols-[4rem_22rem_minmax(0,1fr)] qhd:gap-x-14 qhd:py-9"
                        >
                            <span className="font-mono text-sm text-accent qhd:text-base">{String(index + 1).padStart(2, "0")}</span>
                            <h3 className="card-title">{item.title}</h3>
                            <p className="max-w-168 text-muted qhd:max-w-220">{item.text}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
