import Tag from "@/components/ui/Tag";

type Props = { title: string; items: string[] };

export default function TechnologiesList({ title, items }: Props) {
    return (
        <div>
            <h3 className="eyebrow mb-3 text-dim">{title}</h3>
            <ul className="flex flex-wrap gap-2">
                {items.map((item) => (
                    <li key={item}><Tag>{item}</Tag></li>
                ))}
            </ul>
        </div>
    );
}
