export default function Tag({ children }: { children: React.ReactNode }) {
    return (
        <span className="inline-block rounded-full border border-line px-3.5 py-1 font-mono text-sm text-muted qhd:px-4 qhd:text-base">
            {children}
        </span>
    );
}
