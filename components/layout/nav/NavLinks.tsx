import { localeHref, type Locale } from "@/i18n/config";

export type NavLabels = Record<"projects" | "about" | "howIWork" | "technologies" | "contact", string>;

const links: { href: string; key: keyof NavLabels; accent?: boolean }[] = [
    { href: "#projects", key: "projects" },
    { href: "#about", key: "about" },
    { href: "#how-i-work", key: "howIWork" },
    { href: "#technologies", key: "technologies" },
    { href: "#contact", key: "contact", accent: true },
];

type Props = { lang: Locale; labels: NavLabels; open: boolean; children: React.ReactNode };

export default function NavLinks({ lang, labels, open, children }: Props) {
    return (
        <nav id="menu" aria-label="Menu"
             className={`absolute inset-x-0 top-16 flex h-[calc(100dvh-4rem)] flex-col overflow-y-auto bg-bg px-3.5 pt-2 pb-6 transition-[translate,visibility] duration-500 motion-reduce:transition-none ${
                 open ? "translate-x-0 ease-soft-out" : "invisible translate-x-full ease-smooth"} medium:visible medium:contents`}>
        <div className="flex flex-col medium:flex-row medium:gap-1">
                {links.map((link) => (
                    <a key={link.href} href={`${localeHref(lang)}${link.href}`}
                       className={`rounded px-3.5 py-3 font-mono text-base transition-colors duration-400 ease-smooth hover:bg-panel-2 medium:py-2 medium:text-sm qhd:px-4 qhd:text-base ${
                           link.accent ? "font-medium text-accent hover:text-accent-hover" : "text-muted hover:text-main"}`}>
                        {labels[link.key]}
                    </a>
                ))}
            </div>
            <div className="mt-2 border-t border-line pt-2 medium:m-0 medium:border-0 medium:p-0">{children}</div>
        </nav>
    );
}
