import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;
    const url = request.nextUrl.clone();

    if (pathname === "/en" || pathname.startsWith("/en/")) {
        if (request.headers.get("x-locale") === "en" || pathname.startsWith("/en/opengraph-image")) return NextResponse.next();
        url.pathname = pathname.replace(/^\/en/, "") || "/";
        return NextResponse.redirect(url, 308);
    }

    const headers = new Headers(request.headers);

    if (pathname === "/pl" || pathname.startsWith("/pl/")) {
        headers.set("x-locale", "pl");
        return NextResponse.next({ request: { headers } });
    }

    headers.set("x-locale", "en");
    url.pathname = pathname === "/" ? "/en" : `/en${pathname}`;
    return NextResponse.rewrite(url, { request: { headers } });
}

export const config = { matcher: ["/((?!_next|.*\\..*).*)"] };
