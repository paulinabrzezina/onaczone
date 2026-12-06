import Image from "next/image";
import BrowserWindow from "@/components/ui/BrowserWindow";
import TechList from "@/components/sections/projects/TechList";

type Props = {
    number: string;
    name: string;
    domain: string;
    description: string;
    technologies: string[];
    image?: { src: string; alt: string };
    link?: { href: string; label: string; ariaLabel: string };
    placeholder: string;
    eager?: boolean;
};

export default function Project({ number, name, domain, description, technologies, image, link, placeholder, eager = false }: Props) {
    return (
        <article className="flex flex-col gap-5 tablet:gap-7">
            <BrowserWindow title={domain} link={link}>
                <div className="relative aspect-video bg-panel-2">
                    {image ? (
                        <Image src={image.src} alt={image.alt} fill loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} sizes="(min-width: 160rem) 520px, (min-width: 82.5rem) 400px, (min-width: 64rem) 30vw, (min-width: 48rem) 45vw, 95vw" className="object-cover object-top" />
                    ) : (
                        <span className="grid h-full place-items-center font-mono text-xs text-muted">{placeholder}</span>
                    )}
                </div>
            </BrowserWindow>
            <div>
                <span className="font-mono text-sm text-accent qhd:text-base">{number}</span>
                <h3 className="card-title mt-2.5 mb-3">{name}</h3>
                <p className="mb-5 max-w-110 text-muted">{description}</p>
                <TechList items={technologies} />
            </div>
        </article>
    );
}
