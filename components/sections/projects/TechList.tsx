import Icon from "@/components/ui/Icon";

export default function TechList({ items }: { items: string[] }) {
    return (
        <ul className="flex flex-wrap gap-x-4.5 gap-y-1.5 font-mono text-sm text-muted qhd:text-base">
            {items.map((item) => (
                <li key={item} className="flex items-center gap-1.5">
                    <Icon name="triangle" className="h-[0.6em] w-[0.5em] text-accent" />
                    {item}
                </li>
            ))}
        </ul>
    );
}
