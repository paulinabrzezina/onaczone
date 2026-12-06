import type { Locale } from "@/i18n/config";
import { localeHref } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";

export default async function NotFound({ lang }: { lang: Locale }) {
    const { notFound } = await getDictionary(lang);

    return (
        <main id="main" tabIndex={-1} className="flex flex-1 items-center focus:outline-none">
            <section aria-labelledby="not-found-heading" className="container flex flex-col items-center py-24 text-center tablet:py-32 qhd:py-40">
                <div className="mb-8 tablet:mb-10 qhd:mb-12">
                    <Icon name="404" label="404" className="h-21 w-57 text-accent tablet:h-28 tablet:w-76 big:h-35 big:w-95 qhd:h-42 qhd:w-114" />
                </div>
                <h1 id="not-found-heading" className="h2 mb-3 qhd:mb-4">{notFound.title}</h1>
                <p className="mb-8 max-w-115 text-lg text-muted qhd:mb-10 qhd:text-xl">{notFound.text}</p>
                <Button href={localeHref(lang)} iconEnd="arrow-right">{notFound.button}</Button>
            </section>
        </main>
    );
}
