type Props = { name: string; description: string; color: string };

export default function TechnologyMain({ name, description, color }: Props) {
    return (
        <li
            style={{ "--c": color } as React.CSSProperties}
            className="relative overflow-hidden rounded-xl border border-line bg-panel p-6 after:absolute after:-top-10 after:-right-10 after:size-36 after:rounded-full after:bg-(--c) after:opacity-12 qhd:p-8"
        >
            <strong className="mb-1.5 block font-mono text-xl leading-tight font-bold text-(--c) tablet:text-2xl qhd:text-3xl">{name}</strong>
            <span className="text-sm text-muted qhd:text-base">{description}</span>
        </li>
    );
}
