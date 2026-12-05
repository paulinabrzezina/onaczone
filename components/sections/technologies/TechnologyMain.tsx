import PixelMark from "@/components/sections/technologies/PixelMark";
import type { PixelMarkName } from "@/components/sections/technologies/pixelMarks";

type Props = { name: string; description: string; color: string; mark: PixelMarkName };

export default function TechnologyMain({ name, description, color, mark }: Props) {
    return (
        <li style={{ "--c": color } as React.CSSProperties} className="relative overflow-hidden rounded-xl border border-line bg-panel p-6 qhd:p-8">
            <PixelMark name={mark} className="absolute -top-7 -right-7 size-30 text-(--c) opacity-12 qhd:size-37.5" />
            <strong className="relative mb-1.5 block font-mono text-xl leading-tight font-bold text-(--c) tablet:text-2xl qhd:text-3xl">{name}</strong>
            <span className="relative text-sm text-muted qhd:text-base">{description}</span>
        </li>
    );
}
