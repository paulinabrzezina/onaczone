import type {Locale} from "@/i18n/config";
import {getDictionary} from "@/i18n/dictionaries";
import CurrentYear from "@/components/ui/CurrentYear";

export default async function Footer({lang}: { lang: Locale }) {
    const dict = await getDictionary(lang);
    const currentYear = new Date().getFullYear();

    return (
        <footer className="mt-auto border-t border-line bg-panel">
            <div className="container flex flex-col gap-1 py-3 font-mono text-sm text-dim medium:flex-row medium:justify-between medium:gap-6 qhd:py-5 qhd:text-base">
                <div>&copy; <CurrentYear fallback={currentYear}/> Paulina Brzezina<span className="block whitespace-nowrap tablet:inline"><span className="hidden tablet:inline"> · </span>{dict.footer.taxId}</span></div>
                <div className="hidden tablet:block">{dict.footer.technologies}</div>
            </div>
        </footer>
    );
}
