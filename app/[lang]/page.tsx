import {notFound} from "next/navigation";
import {hasLocale} from "@/i18n/config";
import Banner from "@/components/sections/banner/Banner";
import Numbers from "@/components/sections/numbers/Numbers";
import Projects from "@/components/sections/projects/Projects";
import About from "@/components/sections/About";
import HowIWork from "@/components/sections/HowIWork/HowIWork";
import WorkingWithAi from "@/components/sections/WorkingWithAi";
import Technologies from "@/components/sections/technologies/Technologies";
import Contact from "@/components/sections/Contact";

export default async function Home({params}: PageProps<"/[lang]">) {
    const {lang} = await params;

    if (!hasLocale(lang)) notFound();

    return (
        <main id="main" tabIndex={-1} className="focus:outline-none">
            <Banner lang={lang}/>
            <Numbers lang={lang}/>
            <Projects lang={lang}/>
            <About lang={lang}/>
            <HowIWork lang={lang}/>
            <WorkingWithAi lang={lang}/>
            <Technologies lang={lang}/>
            <Contact lang={lang}/>
        </main>
    );
}
