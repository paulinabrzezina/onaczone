import { localeHref, type Locale } from "@/i18n/config";

export default function Logo({ lang }: { lang: Locale }) {
    return (
        <a href={`${localeHref(lang)}#top`} className="font-mono font-medium text-sm mobile:text-base qhd:text-lg whitespace-nowrap">
            <span className="text-accent">&lt;/&gt;</span> paulina.brzezina
        </a>
    );
}
