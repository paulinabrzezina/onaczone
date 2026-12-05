type Props = { id: string; eyebrow: string; className?: string; children: React.ReactNode };

export default function Heading({ id, eyebrow, className = "mb-10 tablet:mb-14 qhd:mb-16", children }: Props) {
    return (
        <div className={className}>
            <p className="eyebrow mb-2.5 text-accent qhd:mb-3">{eyebrow}</p>
            <h2 id={id} className="h2">{children}</h2>
        </div>
    );
}
