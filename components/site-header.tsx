import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { LocaleSwitcher } from "@/components/locale-switcher";

interface SiteHeaderProps {
    locale: Locale;
    appName: string;
    localeLabel: string;
    switchToEnglish: string;
    switchToVietnamese: string;
}

export function SiteHeader({ locale, appName, localeLabel, switchToEnglish, switchToVietnamese }: SiteHeaderProps) {
    return (
        <header className="mb-8 flex items-center justify-between gap-4 rounded-3xl border border-white/10 bg-slate-900/60 px-5 py-4 shadow-2xl shadow-slate-950/20 backdrop-blur-xl animate-fade-up">
            <Link href={`/${locale}`} className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-linear-to-br from-sky-400 via-cyan-400 to-emerald-300 text-lg font-black text-slate-950 shadow-lg shadow-cyan-400/30 transition-smooth hover:scale-105 hover:-rotate-3">
                    P
                </span>

                <span className="block text-sm font-semibold uppercase tracking-[0.28em] text-sky-300">{appName}</span>
            </Link>
            <div className="flex items-center gap-3">
                <LocaleSwitcher
                    locale={locale}
                    label={localeLabel}
                    switchToEnglish={switchToEnglish}
                    switchToVietnamese={switchToVietnamese}
                />
            </div>
        </header>
    );
}
