"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Locale } from "@/lib/i18n";

interface LocaleSwitcherProps {
    locale: Locale;
    label: string;
    switchToEnglish: string;
    switchToVietnamese: string;
}

function replaceLocale(pathname: string, nextLocale: Locale): string {
    const segments = pathname.split("/").filter(Boolean);
    const remainingSegments = segments.length > 0 ? segments.slice(1) : [];
    const suffix = remainingSegments.length > 0 ? `/${remainingSegments.join("/")}` : "";
    return `/${nextLocale}${suffix}`;
}

export function LocaleSwitcher({ locale, label, switchToEnglish, switchToVietnamese }: LocaleSwitcherProps) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    function switchLocale(nextLocale: Locale): void {
        const queryString = searchParams.toString();
        const nextPath = replaceLocale(pathname, nextLocale);
        router.replace(queryString.length > 0 ? `${nextPath}?${queryString}` : nextPath, {
            scroll: false,
        });
    }

    return (
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2 py-1 text-xs text-slate-300">
            <span className="hidden sm:inline">{label}</span>
            <button
                type="button"
                onClick={() => switchLocale("vi")}
                className={`rounded-full px-3 py-1 transition-smooth ${
                    locale === "vi" ? "bg-white text-slate-950" : "hover:bg-white/10"
                }`}
            >
                {switchToVietnamese}
            </button>
            <button
                type="button"
                onClick={() => switchLocale("en")}
                className={`rounded-full px-3 py-1 transition-smooth ${
                    locale === "en" ? "bg-white text-slate-950" : "hover:bg-white/10"
                }`}
            >
                {switchToEnglish}
            </button>
        </div>
    );
}
