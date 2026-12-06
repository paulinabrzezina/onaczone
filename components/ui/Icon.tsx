export type IconName = "arrow-right" | "download" | "mail" | "team" | "details" | "learning";
type Props = { name: IconName; size?: keyof typeof sizes };

const sizes = { 16: "size-4 qhd:size-5", 96: "h-18 w-24 qhd:h-24 qhd:w-32" };

export default function Icon({ name, size = 16 }: Props) {
    return (
        <span
            aria-hidden="true"
            className={`${sizes[size]} inline-block shrink-0 bg-current mask-contain mask-center mask-no-repeat`}
            style={{ maskImage: `url(/images/icons/${size}/${name}.svg)` }}
        />
    );
}
