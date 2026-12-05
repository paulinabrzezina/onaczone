import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import Heading from "@/components/ui/Heading";
import TechnologyMain from "@/components/sections/technologies/TechnologyMain";
import TechnologiesList from "@/components/sections/technologies/TechnologiesList";
import { mainTechnologies, technologyGroups } from "@/i18n/dictionaries/technologies";
import { text } from "@/i18n/text";

export default async function Technologies({ lang }: { lang: Locale }) {
    const { technologies } = await getDictionary(lang);

    return (
        <section id="technologies" aria-labelledby="technologies-heading" className="section-space">
            <div className="container">
                <Heading id="technologies-heading" eyebrow={technologies.eyebrow}>{technologies.title}</Heading>
                <ul className="mb-8 grid gap-4 tablet:grid-cols-2 big:grid-cols-4 qhd:gap-6">
                    {mainTechnologies.map((tech) => (
                        <TechnologyMain key={tech.name} name={tech.name} color={tech.color} mark={tech.mark} description={text(tech.description, lang)} />
                    ))}
                </ul>
                <div className="grid gap-x-4 gap-y-8 tablet:grid-cols-2 big:grid-cols-4 qhd:gap-x-6">
                    {technologyGroups.map((group) => (
                        <TechnologiesList
                            key={text(group.title, "en")}
                            title={text(group.title, lang)}
                            items={group.items.map((item) => text(item, lang))}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
