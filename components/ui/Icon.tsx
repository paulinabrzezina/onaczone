export type IconName =
    | "arrow-right"
    | "download"
    | "mail"
    | "collaboration"
    | "quality"
    | "organization"
    | "triangle"
    | "404"
    | "tech-react"
    | "tech-nextjs"
    | "tech-js"
    | "tech-wordpress"
    | "tech-html";

type Props = { name: IconName; className?: string; label?: string };

export default function Icon({ name, className = "size-4 qhd:size-5", label }: Props) {
    const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };

    return (
        <span
            {...a11y}
            className={`${className} inline-block shrink-0 bg-current mask-contain mask-center mask-no-repeat`}
            style={{ maskImage: `url(/images/icons/${name}.svg)` }}
        />
    );
}
