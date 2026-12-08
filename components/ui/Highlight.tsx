type Props = { text: string; className?: string };

export default function Highlight({ text, className = "text-accent" }: Props) {
    return text.split(/\*\*(.+?)\*\*/).map((part, index) =>
        index % 2 === 1 ? <span key={index} className={className}>{part}</span> : part,
    );
}
