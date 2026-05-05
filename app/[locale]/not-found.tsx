"use client";

import { useParams } from "next/navigation";
import { EmptyState } from "@/components/empty-state";
import { getDictionarySync, hasLocale, type Locale } from "@/lib/i18n";

export default function NotFoundPage() {
    const params = useParams();
    const localeValue = typeof params.locale === "string" ? params.locale : "";
    const locale = hasLocale(localeValue) ? (localeValue as Locale) : "en";
    const dictionary = getDictionarySync(locale);

    return (
        <section className="py-12">
            <EmptyState
                title={dictionary.notFoundTitle}
                description={dictionary.notFoundDescription}
                actionHref={`/${locale}`}
                actionLabel={dictionary.backHome}
            />
        </section>
    );
}
