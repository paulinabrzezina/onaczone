type Props = { open: boolean; onClick: () => void };

const line = "absolute left-2.5 top-1/2 -mt-px h-0.5 w-6 rounded-full bg-current transition-[translate,rotate,opacity] duration-150 motion-reduce:transition-none";

export default function MenuButton({ open, onClick }: Props) {
    return (
        <button type="button" aria-label="Menu" aria-expanded={open} aria-controls="menu" onClick={onClick}
                className="relative size-11 cursor-pointer text-main medium:hidden">
            <span className={`${line} ${open ? "rotate-45 [transition-delay:0ms,150ms]" : "-translate-y-2 [transition-delay:150ms,0ms]"}`} />
            <span className={`${line} ${open ? "opacity-0" : ""}`} />
            <span className={`${line} ${open ? "-rotate-45 [transition-delay:0ms,150ms]" : "translate-y-2 [transition-delay:150ms,0ms]"}`} />
        </button>
    );
}
