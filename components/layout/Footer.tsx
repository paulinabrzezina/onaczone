import type {Locale} from "@/i18n/config";
import {getDictionary} from "@/i18n/dictionaries";
import CurrentYear from "@/components/ui/CurrentYear";

export default async function Footer({lang}: { lang: Locale }) {
    const dict = await getDictionary(lang);
    const currentYear = new Date().getFullYear();

    return (
        <footer className="mt-auto border-t border-line bg-panel">
            <div className="container flex flex-wrap justify-between gap-3 py-3 font-mono text-sm text-dim qhd:py-5 qhd:text-base">
                <div>&copy; <CurrentYear fallback={currentYear}/> Paulina Brzezina · {dict.footer.taxId}</div>
                <div>{dict.footer.technologies}</div>
            </div>
        </footer>
    );
}
