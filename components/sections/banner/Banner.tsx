import type {Locale} from "@/i18n/config";
import {getDictionary} from "@/i18n/dictionaries";
import Button from "@/components/ui/Button";
import Pill from "@/components/sections/banner/Pill";
import Command from "@/components/sections/banner/Command";

export default async function Banner({lang}: { lang: Locale }) {
    const dict = await getDictionary(lang);

    return (
        <section className="hero-bg py-16 text-center tablet:pt-28 tablet:pb-24 qhd:pt-40 qhd:pb-32">
            <div className="container">
                <Pill href="#contact">
                    <span className="max-tablet:hidden">Paulina Brzezina · </span>{dict.banner.pill}
                </Pill>
                <h1 className="mx-auto mt-8 mb-5 max-w-225 qhd:mt-10 qhd:mb-6 qhd:max-w-300 bg-linear-to-b from-heading-from from-35% to-heading-to bg-clip-text font-mono text-3xl leading-[1.2] font-bold text-transparent tablet:text-5xl big:text-6xl qhd:text-7xl">{dict.banner.title}</h1>
                <p className="mx-auto max-w-150 text-base text-muted tablet:max-w-168 tablet:text-lg qhd:max-w-200 qhd:text-xl">{dict.banner.subtitle}</p>
                <div className="mt-8 flex flex-wrap justify-center gap-3 qhd:mt-10 qhd:gap-4">
                    <Button href="#projects" iconEnd="arrow-right">{dict.banner.buttonLeft}</Button>
                    <Button href={`/cv/paulina-brzezina-cv-${lang}.pdf`} download  variant="secondary" iconEnd="download">{dict.banner.buttonRight}</Button>
                </div>
                <Command email={dict.common.email} label={dict.banner.copyEmail} copiedLabel={dict.banner.copiedLabel} />
            </div>
        </section>
    );
}
