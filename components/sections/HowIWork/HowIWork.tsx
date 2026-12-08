import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import Heading from "@/components/ui/Heading";
import Icon, { type IconName } from "@/components/ui/Icon";

const icons: IconName[] = ["collaboration", "quality", "organization"];

export default async function HowIWork({ lang }: { lang: Locale }) {
    const { howIWork } = await getDictionary(lang);

    return (
        <section id="how-i-work" aria-labelledby="how-i-work-heading" className="section-space text-center">
            <div className="container">
                <Heading id="how-i-work-heading" eyebrow={howIWork.eyebrow}>{howIWork.title}</Heading>
                <ul className="grid gap-10 medium:grid-cols-3 medium:gap-14 qhd:gap-20">
                    {howIWork.items.map((item, index) => (
                        <li key={item.title}>
                            <div className="mb-5 flex justify-center text-accent">
                                <Icon name={icons[index]} className="h-18 w-24 qhd:h-24 qhd:w-32" />
                            </div>
                            <h3 className="h3 mb-3">{item.title}</h3>
                            <p className="mx-auto max-w-85 text-muted">{item.text}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
