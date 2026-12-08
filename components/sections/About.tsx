import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import Heading from "@/components/ui/Heading";
import Highlight from "@/components/ui/Highlight";

export default async function About({ lang }: { lang: Locale }) {
    const { about } = await getDictionary(lang);

    return (
        <section id="about" aria-labelledby="about-heading" className="section-space">
            <div className="container">
                <Heading id="about-heading" eyebrow={about.eyebrow}>{about.title}</Heading>
                <div className="grid items-start gap-9 medium:grid-cols-2 medium:gap-20 qhd:gap-28">
                    <p className="lead">
                        <Highlight text={about.lead} />
                    </p>
                    <div className="space-y-4 text-muted">
                        {about.paragraphs.map((text) => (
                            <p key={text}>{text}</p>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
