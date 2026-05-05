"use client";

import { useParams } from "next/navigation";
import { getDictionarySync, hasLocale, type Locale } from "@/lib/i18n";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
    const params = useParams();
    const localeValue = typeof params.locale === "string" ? params.locale : "";
    const locale = hasLocale(localeValue) ? (localeValue as Locale) : "en";
    const dictionary = getDictionarySync(locale);

    return (
        <section className="flex min-h-[60vh] items-center justify-center py-12">
            <div className="max-w-xl rounded-3xl border border-white/10 bg-slate-900/75 p-8 text-center shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-300">{dictionary.errorTitle}</p>
                <h1 className="mt-4 text-3xl font-semibold text-white">{dictionary.errorTitle}</h1>
                <p className="mt-3 text-sm leading-6 text-slate-300">{dictionary.errorDescription}</p>
                <button
                    type="button"
                    onClick={reset}
                    className="mt-6 inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-medium text-slate-950 transition hover:bg-slate-200"
                >
                    {dictionary.retry}
                </button>
            </div>
        </section>
    );
}
