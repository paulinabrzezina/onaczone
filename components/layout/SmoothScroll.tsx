"use client";

import { useEffect } from "react";

export default function SmoothScroll() {
    useEffect(() => {
        const target = location.hash ? document.querySelector(location.hash) : null;
        const scrollToTarget = () => target?.scrollIntoView({ behavior: "instant" });

        if (location.hash) {
            history.replaceState(history.state, "", location.pathname + location.search);
            if (document.readyState === "complete") scrollToTarget();
            else window.addEventListener("load", scrollToTarget, { once: true });
        }

        const onClick = (e: MouseEvent) => {
            if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

            const link = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[href*='#']");
            if (!link || link.origin !== location.origin || link.pathname !== location.pathname) return;

            const target = link.hash === "#top" ? document.body : document.querySelector(link.hash);
            if (!target) return;

            e.preventDefault();
            const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
            target.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth" });
            if (target instanceof HTMLElement && target.tabIndex === -1) target.focus({ preventScroll: true });
        };

        document.addEventListener("click", onClick, { capture: true });
        return () => document.removeEventListener("click", onClick, { capture: true });
    }, []);

    return null;
}
