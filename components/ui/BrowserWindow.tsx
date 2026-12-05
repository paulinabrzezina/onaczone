type Link = { href: string; label: string; ariaLabel: string };

const variants = {
    page: "",
    code: "overflow-x-auto px-6 py-5 font-mono text-sm leading-loose qhd:px-8 qhd:py-7 qhd:text-base",
};

type Props = { title: string; variant?: keyof typeof variants; link?: Link; children: React.ReactNode };

export default function BrowserWindow({ title, variant = "page", link, children }: Props) {
    return (
        <div className="overflow-hidden rounded-lg border border-line bg-panel shadow-[0_30px_70px_rgb(0_0_0/0.3)]">
            <div className="flex items-center gap-1.5 border-b border-line bg-panel-2 px-3.5 py-2.5">
                <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full bg-dot" />
                <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full bg-dot" />
                <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full bg-dot" />
                <span className="ml-3 min-w-0 flex-1 truncate rounded bg-panel px-3 py-1 font-mono text-xs text-dim qhd:text-sm">{title}</span>
                {link && (
                    <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={link.ariaLabel}
                        className="ml-2 shrink-0 rounded bg-accent px-2.5 py-1 font-mono text-xs font-medium text-bg transition-colors duration-300 ease-smooth hover:bg-accent-hover qhd:text-sm"
                    >
                        {link.label}
                    </a>
                )}
            </div>
            <div className={variants[variant]}>{children}</div>
        </div>
    );
}
