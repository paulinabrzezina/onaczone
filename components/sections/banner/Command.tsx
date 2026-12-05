"use client";
import { useEffect, useRef, useState } from "react";

type Props = { email: string; label: string; copiedLabel: string };

export default function Command({ email, label, copiedLabel }: Props) {
    const [copied, setCopied] = useState(false);
    const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

    useEffect(() => () => clearTimeout(timer.current), []);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(email);
        } catch {
            return;
        }
        setCopied(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="mt-10 inline-flex flex-wrap items-center justify-center gap-x-3.5 gap-y-2 rounded-lg border border-line bg-panel py-2 pr-2 pl-4.5 font-mono text-sm text-muted qhd:mt-14 qhd:gap-4 qhd:pl-6 qhd:text-base">
            <span className="whitespace-nowrap">$ <span className="text-accent">npx hire paulina-brzezina</span></span>
            <button type="button" onClick={copy} className="grid min-h-8 cursor-pointer whitespace-nowrap place-items-center rounded-md border border-line bg-panel-2 px-2.5 text-xs qhd:min-h-10 qhd:px-3 qhd:text-sm transition-colors duration-300 ease-smooth hover:text-main">
                <span aria-hidden={copied} className={`col-start-1 row-start-1 transition-opacity duration-300 ease-smooth motion-reduce:transition-none ${copied ? "opacity-0" : ""}`}>{label}</span>
                <span aria-hidden={!copied} className={`col-start-1 row-start-1 transition-opacity duration-300 ease-smooth motion-reduce:transition-none ${copied ? "" : "opacity-0"}`}>{copiedLabel}</span>
            </button>
            <span role="status" className="sr-only">{copied ? copiedLabel : ""}</span>
        </div>
    );
}
