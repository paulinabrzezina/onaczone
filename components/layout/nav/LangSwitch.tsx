import Link from "next/link";
import { locales, localeHref, type Locale } from "@/i18n/config";

export default function LangSwitch({ lang }: { lang: Locale }) {
    return (
        <div className="flex items-center font-mono text-sm text-line-strong qhd:text-base">
            {locales.map((code, i) => (
                <span key={code} className="flex items-center">
                      {i > 0 && <span aria-hidden="true">/</span>}
                    {code === lang ? (
                        <span aria-current="page"
                              className="inline-flex min-w-12 justify-center py-3 text-base font-medium text-main medium:min-w-0 medium:px-1.5 medium:py-2 medium:text-sm qhd:px-2 qhd:text-base">{code}</span>
                    ) : (
                        <Link href={localeHref(code)} lang={code} hrefLang={code}
                              className="inline-flex min-w-12 justify-center rounded py-3 text-base text-muted transition-colors duration-300 ease-smooth hover:bg-panel-2 hover:text-main medium:min-w-0 medium:px-1.5 medium:py-2
  medium:text-sm">{code}</Link>
                    )}
                  </span>
            ))}
        </div>
    );
}
