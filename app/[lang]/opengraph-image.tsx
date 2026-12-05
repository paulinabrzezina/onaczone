import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { defaultLocale, hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const technologies = ["React", "Next.js", "TypeScript", "WordPress"];

const colors = {
    bg: "#22252D",
    line: "#343844",
    main: "#F4F5F7",
    muted: "#A3A9B6",
    dim: "#868C9B",
    accent: "#36F5A6",
    glow: "rgba(54, 245, 166, 0.14)",
    headingFrom: "#FFFFFF",
    headingTo: "#8C93A3",
};

const font = (file: string) => readFile(join(process.cwd(), "assets/fonts", file));

export async function generateImageMetadata({ params }: { params: Promise<{ lang: string }> }) {
    const { lang } = await params;
    const { meta } = await getDictionary(hasLocale(lang) ? lang : defaultLocale);
    return [{ id: "og", alt: meta.ogAlt, size, contentType }];
}

export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
    const { lang } = await params;
    const { meta } = await getDictionary(hasLocale(lang) ? lang : defaultLocale);

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: "64px 80px",
                    fontFamily: "Roboto Mono",
                    color: colors.main,
                    backgroundColor: colors.bg,
                    backgroundImage: `radial-gradient(700px 360px at 50% 0%, ${colors.glow}, transparent 70%), linear-gradient(${colors.line} 1px, transparent 1px), linear-gradient(90deg, ${colors.line} 1px, transparent 1px)`,
                    backgroundSize: "100% 100%, 64px 64px, 64px 64px",
                }}
            >
                <div style={{ display: "flex", fontSize: 28, fontWeight: 500 }}>
                    <span style={{ color: colors.accent, marginRight: 17 }}>{"</>"}</span>
                    paulina.brzezina
                </div>

                <div style={{ display: "flex", flexDirection: "column" }}>
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            fontSize: 92,
                            fontWeight: 700,
                            lineHeight: 1.05,
                            marginBottom: 20,
                            backgroundImage: `linear-gradient(to bottom, ${colors.headingFrom} 35%, ${colors.headingTo})`,
                            backgroundClip: "text",
                            color: "transparent",
                        }}
                    >
                        <span>Paulina</span>
                        <span>Brzezina</span>
                    </div>
                    <div style={{ display: "flex", fontSize: 40, fontWeight: 500 }}>
                        <span style={{ color: colors.dim, marginRight: 24 }}>{"//"}</span>
                        <span style={{ color: colors.accent }}>{meta.ogRole}</span>
                    </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontSize: 24, fontWeight: 500 }}>
                    <div style={{ display: "flex", color: colors.muted }}>
                        {technologies.map((name) => (
                            <div key={name} style={{ display: "flex", alignItems: "center", marginRight: 28 }}>
                                <svg width="12" height="14" viewBox="0 0 12 14" style={{ marginRight: 10 }}>
                                    <path d="M0 0L12 7L0 14Z" fill={colors.accent} />
                                </svg>
                                {name}
                            </div>
                        ))}
                    </div>
                    <span style={{ color: colors.dim }}>onaczone.pl</span>
                </div>
            </div>
        ),
        {
            ...size,
            fonts: [
                { name: "Roboto Mono", data: await font("RobotoMono-Medium.woff"), weight: 500 },
                { name: "Roboto Mono", data: await font("RobotoMono-Bold.woff"), weight: 700 },
            ],
        },
    );
}
