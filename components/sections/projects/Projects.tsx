import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { text } from "@/i18n/text";
import Heading from "@/components/ui/Heading";
import Project from "@/components/sections/projects/Project";
import { projects as items } from "@/i18n/dictionaries/projects";

export default async function Projects({ lang }: { lang: Locale }) {
    const { projects } = await getDictionary(lang);

    return (
        <section id="projects" aria-labelledby="projects-heading" className="section-space">
            <div className="container">
                <Heading id="projects-heading" eyebrow={projects.eyebrow}>{projects.title}</Heading>
                <div className="grid grid-cols-1 gap-x-10 gap-y-10 tablet:grid-cols-2 tablet:gap-y-14 medium:grid-cols-3 big:gap-y-16 qhd:gap-x-14 qhd:gap-y-24">
                    {items.map((project, index) => (
                        <Project
                            key={project.name}
                            number={String(index + 1).padStart(2, "0")}
                            name={project.name}
                            domain={project.domain}
                            description={text(project.description, lang)}
                            technologies={project.technologies.map((item) => text(item, lang))}
                            image={project.image ? { src: project.image, alt: `${projects.screenshotAlt} ${project.name}` } : undefined}
                            link={project.href ? { href: project.href, label: projects.open, ariaLabel: `${projects.openAria} ${project.name}` } : undefined}
                            placeholder={projects.placeholder}
                            eager={index === 0}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
