import type { ReactNode } from "react";
import { Inter, Roboto_Mono } from "next/font/google";
import "@/app/styles/_globals.css";
import type { Locale } from "@/i18n/config";
import Nav from "@/components/layout/nav/Nav";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";

const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin", "latin-ext"],
    fallback: ["system-ui", "sans-serif"],
});

const robotoMono = Roboto_Mono({
    variable: "--font-roboto-mono",
    subsets: ["latin", "latin-ext"],
    fallback: ["ui-monospace", "monospace"],
});

export default function Document({ lang, children }: { lang: Locale; children: ReactNode }) {
    return (
        <html lang={lang} className={`${inter.variable} ${robotoMono.variable} h-full scroll-pt-16 qhd:scroll-pt-20 antialiased`}>
            <body className="min-h-full flex flex-col overflow-x-clip">
                <Nav lang={lang} />
                {children}
                <Footer lang={lang} />
                <SmoothScroll />
            </body>
        </html>
    );
}
