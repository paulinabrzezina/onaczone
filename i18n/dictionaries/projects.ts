import type { Text } from "@/i18n/text";

export type Project = {
    name: string;
    domain: string;
    href?: string;
    image?: string;
    description: Text;
    technologies: Text[];
};

export const projects: Project[] = [
    {
        name: "IT Insights",
        domain: "itinsights.future-processing.com",
        image: "/images/projects/it-insights.jpg",
        description: {
            pl: "Platforma z webinarami, podcastami i artykułami dla liderów IT. Front-end w Gatsby pobierał treści z WordPressa przez GraphQL. Zbudowałam wiele podstron i formularze rejestracyjne.",
            en: "A platform with webinars, podcasts and articles for IT leaders. The Gatsby front-end pulled content from WordPress via GraphQL. I built many of its pages and the registration forms.",
        },
        technologies: ["React", "Gatsby", "GraphQL", "Headless WP"],
    },
    {
        name: "future-processing.com",
        domain: "future-processing.com",
        href: "https://www.future-processing.com/",
        image: "/images/projects/future-processing.jpg",
        description: {
            pl: "Główna strona firmy. Front-end na modułach JavaScript ładowanych na żądanie. Po moich optymalizacjach wynik Lighthouse na telefonach wzrósł z 35 do 80.",
            en: "The company's main website. The front-end runs on JavaScript modules loaded on demand. After my optimisations, the mobile Lighthouse score went up from 35 to 80.",
        },
        technologies: ["JavaScript ES6+", "Webpack", "SCSS", "WordPress"],
    },
    {
        name: "Kariera FP",
        domain: "kariera.future-processing.pl",
        href: "https://kariera.future-processing.pl/",
        image: "/images/projects/kariera.jpg",
        description: {
            pl: "Serwis z ofertami pracy. Oferty są automatycznie pobierane z systemu rekrutacyjnego Lever przez REST API, a kandydaci aplikują bezpośrednio na stronie.",
            en: "A careers site. Job offers are pulled automatically from the Lever recruitment system via REST API, and candidates apply directly on the site.",
        },
        technologies: ["TypeScript", "REST API", "WordPress"],
    },
    {
        name: "Ad Tool",
        domain: "ad-tool",
        description: {
            pl: "Wieloetapowa ankieta, która na podstawie odpowiedzi poleca usługi firmy. Współtworzyłam logikę punktacji i komponenty kolejnych kroków.",
            en: "A multi-step survey that recommends the company's services based on the answers. I co-created the scoring logic and the components for each step.",
        },
        technologies: ["React", "Redux Toolkit", "Gatsby"],
    },
    {
        name: "Furry Diary",
        domain: "Google Play · Furry Diary",
        href: "https://play.google.com/store/apps/details?id=pl.furrydiary.app",
        image: "/images/projects/furry-diary.jpg",
        description: {
            pl: "Moja własna aplikacja mobilna na Androida, dostępna w Google Play. [ dopisz jedno zdanie: do czego służy i co w niej zrobiłaś ]",
            en: "My own Android app, available on Google Play. [ add one sentence: what it is for and what you built ]",
        },
        technologies: ["Flutter", "Firebase"],
    },
    {
        name: "FPlay",
        domain: "fplay.pl",
        href: "https://fplay.pl/",
        image: "/images/projects/fplay.jpg",
        description: {
            pl: "[ krótki opis projektu: czym jest strona i co w niej zrobiłaś ]",
            en: "[ short description: what the site is and what you built ]",
        },
        technologies: ["React", "Gatsby"],
    },
    {
        name: "Akademia GOPR",
        domain: "akademia.gopr.pl",
        href: "https://akademia.gopr.pl/sklep",
        image: "/images/projects/akademia-gopr.jpg",
        description: {
            pl: "Sklep internetowy z front-endem w Gatsby i React. WordPress z WooCommerce działał jako headless CMS.",
            en: "An online shop with a Gatsby and React front-end. WordPress with WooCommerce served as a headless CMS.",
        },
        technologies: ["React", "Gatsby", "WooCommerce"],
    },
    {
        name: "SmartFlow",
        domain: "smart-flow.eu",
        href: "https://smart-flow.eu/en/",
        image: "/images/projects/smartflow.jpg",
        description: {
            pl: "[ krótki opis projektu: czym jest strona i co w niej zrobiłaś ]",
            en: "[ short description: what the site is and what you built ]",
        },
        technologies: ["WordPress", "ACF", "Polylang"],
    },
    {
        name: "Zdrowa Kuchnia",
        domain: "zdrowa-kuchnia.com",
        href: "https://zdrowa-kuchnia.com",
        image: "/images/projects/zdrowa-kuchnia.jpg",
        description: {
            pl: "Mój własny projekt: strona z przepisami. Zaprojektowałam i zbudowałam ją od początku do końca.",
            en: "My own project: a recipe website. I designed and built it from start to finish.",
        },
        technologies: ["WordPress", { pl: "Wydajność", en: "Performance" }, "WCAG"],
    },
];
