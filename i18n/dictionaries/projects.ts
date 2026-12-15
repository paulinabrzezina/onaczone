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
            pl: "Platforma z webinarami, podcastami i artykułami dla liderów IT. Front-end w Gatsby pobierał treści z WordPressa przez GraphQL.",
            en: "A platform with webinars, podcasts and articles for IT leaders. The Gatsby front-end pulled content from WordPress via GraphQL.",
        },
        technologies: ["React", "Gatsby", "GraphQL", "Headless WP"],
    },
    {
        name: "Future Processing",
        domain: "future-processing.com",
        href: "https://www.future-processing.com/",
        image: "/images/projects/future-processing.jpg",
        description: {
            pl: "Główna strona firmy. Front-end na modułach JavaScript ładowanych na żądanie. Po moich optymalizacjach wynik Lighthouse na telefonach wzrósł z 35 do 80.",
            en: "The company's main website. The front-end runs on JavaScript modules loaded on demand. After my optimisations, the mobile Lighthouse score went up from 35 to 80.",
        },
        technologies: ["WordPress", "PHP", "JavaScript ES6+", "Webpack", "SCSS", "Lighthouse"],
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
        technologies: ["WordPress", "PHP", "TypeScript", "REST API"],
    },
    {
        name: "Ad Tool",
        domain: "ad-tool",
        image: "/images/projects/ad-tool.jpg",
        description: {
            pl: "Wieloetapowa ankieta, która na podstawie odpowiedzi poleca usługi firmy. Współtworzyłam logikę punktacji i komponenty kolejnych kroków.",
            en: "A multi-step survey that recommends the company's services based on the answers. I co-created the scoring logic and the components for each step.",
        },
        technologies: ["React", "Redux Toolkit", "Gatsby", "REST API", "Headless WP"],
    },
    {
        name: "Furry Diary",
        domain: "Google Play · Furry Diary",
        href: "https://play.google.com/store/apps/details?id=pl.furrydiary.app",
        image: "/images/projects/furry-diary.jpg",
        description: {
            pl: "Moja aplikacja mobilna na Androida. Umożliwia prowadzenie dziennika zwierzaka i przechowywanie informacji związanych z jego codzienną opieką. Odpowiadam za projekt i implementację aplikacji.",
            en: "My Android mobile app. It lets you keep a diary for your pet and store information about its everyday care. I am responsible for the app’s design and implementation.",
        },
        technologies: ["Flutter", "Firebase", "Cloud Functions", "Node.js"],
    },
    {
        name: "FPlay",
        domain: "fplay.pl",
        href: "https://fplay.pl/",
        image: "/images/projects/fplay.jpg",
        description: {
            pl: "Aplikacja eventowa zbudowana w React i Gatsby. Odpowiadałam za implementację front-endu i przygotowanie interfejsu opartego na komponentach.",
            en: "An event app built with React and Gatsby. I was responsible for implementing the front-end and building a component-based interface.",
        },
        technologies: ["React", "Gatsby"],
    },
    {
        name: "Akademia GOPR",
        domain: "akademia.gopr.pl",
        href: "https://akademia.gopr.pl/sklep",
        image: "/images/projects/akademia-gopr.jpg",
        description: {
            pl: "Sklep internetowy z front-endem w Gatsby i React. WordPress z WooCommerce działa jako headless CMS.",
            en: "An online shop with a Gatsby and React front-end. WordPress with WooCommerce works as a headless CMS.",
        },
        technologies: ["React", "Gatsby", "WooCommerce"],
    },
    {
        name: "SmartFlow",
        domain: "smart-flow.eu",
        href: "https://smart-flow.eu/en/",
        image: "/images/projects/smartflow.jpg",
        description: {
            pl: "Serwis produktowy platformy SmartFlow, która wspiera przedsiębiorstwa wodociągowe w monitorowaniu sieci, wykrywaniu awarii i ograniczaniu strat wody.",
            en: "The product website of the SmartFlow platform, which helps water utilities monitor their networks, detect failures and reduce water loss.",
        },
        technologies: ["WordPress", "ACF", "Polylang"],
    },
    {
        name: "Zdrowa Kuchnia",
        domain: "zdrowa-kuchnia.com",
        href: "https://zdrowa-kuchnia.com",
        image: "/images/projects/zdrowa-kuchnia.jpg",
        description: {
            pl: "Strona z przepisami kulinarnymi. Odpowiadałam za projekt graficzny, architekturę i pełną implementację - od pierwszego szkicu po wdrożenie.",
            en: "A recipe website. I was responsible for the graphic design, architecture and full implementation - from the first sketch to deployment.",
        },
        technologies: ["WordPress", "PHP", "JavaScript ES6+", "SCSS", { pl: "Wydajność", en: "Performance" }, "WCAG"],
    },
];
