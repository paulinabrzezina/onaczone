export default function TechList({ items }: { items: string[] }) {
    return (
        <ul className="flex flex-wrap gap-x-4.5 gap-y-1.5 font-mono text-sm text-muted qhd:text-base">
            {items.map((item) => (
                <li key={item} className="flex items-center gap-1.5 before:h-[0.6em] before:w-[0.5em] before:shrink-0 before:bg-accent before:content-[''] before:[clip-path:polygon(0_0,100%_50%,0_100%)]">{item}</li>
            ))}
        </ul>
    );
}
