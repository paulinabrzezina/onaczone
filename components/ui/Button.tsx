import Link from "next/link";
import type { ComponentProps } from "react";
import Icon, { type IconName } from "@/components/ui/Icon";

type Props = ComponentProps<typeof Link> & {
    variant?: "primary" | "secondary";
    iconStart?: IconName;
    iconEnd?: IconName;
};

const variants = {
    primary: "bg-accent text-bg hover:bg-accent-hover",
    secondary: "border border-line-strong text-main hover:border-muted",
};

export default function Button({ variant = "primary", iconStart, iconEnd, children, ...props }: Props) {
    return (
        <Link
            className={`inline-flex min-h-12 items-center gap-2 rounded ${iconStart ? "pl-4 qhd:pl-5" : "pl-5 qhd:pl-6"} ${iconEnd ? "pr-4 qhd:pr-5" : "pr-5 qhd:pr-6"} font-mono text-sm font-medium qhd:min-h-14 qhd:gap-2.5 qhd:text-base transition-colors duration-300 ease-smooth ${variants[variant]}`}
            {...props}
        >
            {iconStart && <Icon name={iconStart} />}
            {children}
            {iconEnd && <Icon name={iconEnd} />}
        </Link>
    );
}
