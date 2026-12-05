import { pixelMarks, type PixelMarkName } from "@/components/sections/technologies/pixelMarks";

const toPath = (rows: string[]) =>
    rows.flatMap((row, y) => [...row].map((cell, x) => (cell === "#" ? `M${x} ${y}h1v1h-1z` : ""))).join("");

export default function PixelMark({ name, className }: { name: PixelMarkName; className?: string }) {
    const rows = pixelMarks[name];

    return (
        <svg aria-hidden="true" viewBox={`0 0 ${rows[0].length} ${rows.length}`} className={`fill-current ${className ?? ""}`} shapeRendering="crispEdges">
            <path d={toPath(rows)} />
        </svg>
    );
}
