import type { ReactNode } from "react";

type Props = { value: ReactNode; label: string };

export default function NumberItem({ value, label }: Props) {
    return (
        <li className="relative border-t border-line pt-5 qhd:pt-6 before:absolute before:-top-px before:left-0 before:h-0.5 before:w-10 before:bg-accent qhd:before:w-12">
            <strong className="block font-mono text-xl leading-[1.1] font-bold mobile:text-2xl tablet:text-3xl big:text-4xl qhd:text-5xl">{value}</strong>
            <span className="mt-2.5 block max-w-70 text-muted qhd:mt-3 qhd:max-w-90">{label}</span>
        </li>
    );
}
