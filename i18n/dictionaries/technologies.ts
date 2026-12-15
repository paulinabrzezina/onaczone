import type { Text } from "@/i18n/text";
import type { IconName } from "@/components/ui/Icon";

export const mainTechnologies: { name: string; color: string; mark: IconName; description: Text }[] = [
    {
        name: "React",
        color: "var(--color-tech-react)",
        mark: "tech-react",
        description: {
            pl: "IT Insights, Ad Tool, sklep Akademii GOPR, komponenty w WordPressie",
            en: "IT Insights, Ad Tool, Akademia GOPR shop, components in WordPress",
        },
    },
    {
        name: "HTML / CSS",
        color: "var(--color-tech-html)",
        mark: "tech-html",
        description: {
            pl: "semantyczny HTML, responsywne strony, SCSS, BEM i Tailwind CSS",
            en: "semantic HTML, responsive websites, SCSS, BEM and Tailwind CSS",
        },
    },
    {
        name: "JS / TypeScript",
        color: "var(--color-tech-js)",
        mark: "tech-js",
        description: {
            pl: "architektura front-endu firmowych stron, serwis Kariera FP",
            en: "front-end architecture of company websites, Kariera FP careers site",
        },
    },
    {
        name: "WordPress",
        color: "var(--color-tech-wp)",
        mark: "tech-wordpress",
        description: "future-processing.com, Kariera FP, SmartFlow, Zdrowa Kuchnia",
    },
];

export const technologyGroups: { title: Text; items: Text[] }[] = [
    {
        title: "Front-end",
        items: ["Next.js", "Redux Toolkit", "GraphQL", "Vue.js", "jQuery", "HTML5", "CSS3", "SCSS", "BEM", "Tailwind CSS", "CSS Modules", "RWD"],
    },
    {
        title: { pl: "Jakość", en: "Quality" },
        items: ["Code review", "SOLID", "Jest", "Playwright", "Lighthouse", "Core Web Vitals", "SEO", { pl: "Dostępność (WCAG)", en: "Accessibility (WCAG)" }],
    },
    {
        title: { pl: "Narzędzia i workflow", en: "Tools and workflow" },
        items: ["Git", "GitLab CI/CD", "Docker", "npm", "Composer", "Webpack", "ESLint", "Claude Code", "Jira", "Scrum", "HubSpot", "Figma", "Photoshop", "Illustrator"],
    },
    {
        title: { pl: "Backend i API", en: "Backend and API" },
        items: ["PHP 8", "Elementor", "ACF", "Polylang", "MySQL", "REST API", "Headless CMS", "OpenAI API", "DeepL API"],
    },
];
