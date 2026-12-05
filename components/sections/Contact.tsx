import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import Heading from "@/components/ui/Heading";
import Button from "@/components/ui/Button";
import BrowserWindow from "@/components/ui/BrowserWindow";

const key = (name: string) => <span className="text-code-key">&quot;{name}&quot;</span>;
const link = "text-accent underline-offset-4 hover:underline";

export default async function Contact({ lang }: { lang: Locale }) {
    const { common, contact } = await getDictionary(lang);
    const linkedinLabel = common.linkedin.replace(/^https:\/\/(www\.)?linkedin\.com\//, "").replace(/\/$/, "");

    return (
        <section id="contact" aria-labelledby="contact-heading" className="section-space pb-16 tablet:pb-20 big:pb-30 qhd:pb-40">
            <div className="container grid items-center gap-10 medium:grid-cols-2 medium:gap-18 qhd:gap-24">
                <div>
                    <Heading id="contact-heading" eyebrow={contact.eyebrow} className="mb-4 qhd:mb-5">
                        {contact.title} <span className="text-accent">{contact.titleAccent}</span>
                    </Heading>
                    <p className="mb-8 max-w-115 text-lg text-muted qhd:text-xl">{contact.text}</p>
                    <div className="flex flex-wrap gap-3 qhd:gap-4">
                        <Button href={`mailto:${common.email}`} iconEnd="mail">{contact.emailButton}</Button>
                        <Button href={`/cv/paulina-brzezina-cv-${lang}.pdf`} download variant="secondary" iconEnd="download">{contact.cvButton}</Button>
                    </div>
                </div>
                <BrowserWindow title={contact.file} variant="code">
                    <p><span className="text-dim">$</span> cat {contact.json}</p>
                    <p>{"{"}</p>
                    <p className="pl-[2ch]">{key("email")}: <a href={`mailto:${common.email}`} className={link}>&quot;{common.email}&quot;</a>,</p>
                    <p className="pl-[2ch]">{key("linkedin")}: <a href={common.linkedin} target="_blank" rel="noopener noreferrer" className={link}>&quot;{linkedinLabel}&quot;</a>,</p>
                    <p className="pl-[2ch]">{key(contact.locationKey)}: <span className="text-accent">&quot;{contact.location}&quot;</span>,</p>
                    <p className="pl-[2ch]">{key(contact.statusKey)}: <span className="text-accent">&quot;{contact.status}&quot;</span></p>
                    <p>{"}"}</p>
                    <p>
                        <span className="text-dim">$</span>{" "}
                        <span aria-hidden="true" className="inline-block h-4 w-2 animate-blink bg-accent align-[-3px] motion-reduce:animate-none" />
                    </p>
                </BrowserWindow>
            </div>
        </section>
    );
}
