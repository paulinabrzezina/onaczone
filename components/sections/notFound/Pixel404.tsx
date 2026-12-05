const four = ["...#.", "..##.", ".#.#.", "#..#.", "#####", "...#.", "...#."];
const zero = [".###.", "#...#", "#..##", "#.#.#", "##..#", "#...#", ".###."];
const rows = four.map((row, index) => `${row}..${zero[index]}..${row}`);

const path = rows
    .flatMap((row, y) => [...row].map((cell, x) => (cell === "#" ? `M${x} ${y}h1v1h-1z` : "")))
    .join("");

export default function Pixel404() {
    return (
        <svg
            role="img"
            aria-label="404"
            viewBox={`0 0 ${rows[0].length} ${rows.length}`}
            className="h-21 w-auto fill-current text-accent tablet:h-28 big:h-35 qhd:h-42"
            shapeRendering="crispEdges"
        >
            <path d={path} />
        </svg>
    );
}
