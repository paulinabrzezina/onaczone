"use client";

import { useEffect, useState } from "react";
import MenuButton from "@/components/layout/nav/MenuButton";
import NavLinks, { type NavLabels } from "@/components/layout/nav/NavLinks";
import LangSwitch from "@/components/layout/nav/LangSwitch";
import type { Locale } from "@/i18n/config";

export default function NavMenu({ lang, labels }: { lang: Locale; labels: NavLabels }) {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (!open) return;
        const button = document.querySelector<HTMLElement>("[aria-controls='menu']");
        const inMenu = (el: HTMLElement) => !!el.closest("#menu") || !!button?.contains(el);

        const onClick = (e: MouseEvent) => {
            const el = e.target as HTMLElement;
            if (!inMenu(el) || el.closest("#menu a")) setOpen(false);
        };
        const onFocus = (e: FocusEvent) => { if (!inMenu(e.target as HTMLElement)) setOpen(false); };
        const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); button?.focus(); } };
        const desktop = window.matchMedia("(min-width: 64rem)");
        const onResize = () => { if (desktop.matches) setOpen(false); };

        document.body.style.overflow = "hidden";
        document.addEventListener("click", onClick);
        document.addEventListener("focusin", onFocus);
        document.addEventListener("keydown", onKey);
        desktop.addEventListener("change", onResize);
        return () => {
            document.body.style.overflow = "";
            document.removeEventListener("click", onClick);
            document.removeEventListener("focusin", onFocus);
            document.removeEventListener("keydown", onKey);
            desktop.removeEventListener("change", onResize);
        };
    }, [open]);

    return (
        <>
            <MenuButton open={open} onClick={() => setOpen(!open)} />
            <NavLinks lang={lang} labels={labels} open={open}>
                <LangSwitch lang={lang} />
            </NavLinks>
        </>
    );
}
