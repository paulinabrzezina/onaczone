import Logo from "@/components/ui/Logo";
import NavMenu from "@/components/layout/nav/NavMenu";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export default async function Nav({ lang }: { lang: Locale }) {
    const { nav } = await getDictionary(lang);

    return (
        <header className="sticky top-0 z-30 border-b border-line bg-bg/92 backdrop-blur-[10px]">
            <div className="container flex h-16 qhd:h-20 items-center justify-between gap-5">
                <Logo lang={lang} />
                <NavMenu lang={lang} labels={nav} />
            </div>
        </header>
    );
}
