import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";

export default function Pill({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <Link href={href} className="inline-flex items-center gap-2.5 rounded-full border border-line bg-panel/85 py-1 pr-4 pl-1.5 font-mono text-sm text-muted qhd:gap-3 qhd:pr-5 qhd:text-base transition-colors duration-300 ease-smooth hover:border-dim
  hover:text-main">
            <Image src="/images/paulina-brzezina.png" alt="" width={28} height={28} className="size-7 qhd:size-9 rounded-full object-cover grayscale" />
            <span aria-hidden="true" className="size-2 qhd:size-2.5 rounded-full bg-accent shadow-[0_0_10px_var(--color-accent)]" />
            {children}
            <Icon name="arrow-right" />
        </Link>
    );
}
