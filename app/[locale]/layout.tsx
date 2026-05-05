import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { LocaleDocumentSync } from "@/components/locale-document-sync";
import { SiteHeader } from "@/components/site-header";
import { getDictionary, hasLocale, type Locale } from "@/lib/i18n";

type LocaleParams = Promise<{ locale: string }>;

export async function generateStaticParams(): Promise<Array<{ locale: Locale }>> {
    return [{ locale: "vi" }, { locale: "en" }];
}

export default async function LocaleLayout({
    children,
    params,
}: Readonly<{
    children: ReactNode;
    params: LocaleParams;
}>) {
    const { locale } = await params;

    if (!hasLocale(locale)) {
        notFound();
    }

    const dictionary = await getDictionary(locale);

    return (
        <>
            <LocaleDocumentSync locale={locale} />
            <div className="flex min-h-full flex-col gap-8 py-6 sm:py-8 lg:py-10">
                <SiteHeader
                    locale={locale}
                    appName={dictionary.appName}
                    localeLabel={dictionary.localeLabel}
                    switchToEnglish={dictionary.switchToEnglish}
                    switchToVietnamese={dictionary.switchToVietnamese}
                />
                <div className="flex-1">{children}</div>
            </div>
        </>
    );
}
