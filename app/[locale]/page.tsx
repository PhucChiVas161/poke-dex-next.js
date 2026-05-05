import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PokemonInfiniteList } from "@/components/pokemon-infinite-list";
import { PokemonSearch } from "@/components/pokemon-search";
import { getDictionary, hasLocale, type Locale } from "@/lib/i18n";
import { getPokemonPage } from "@/services/pokemon";

type LocaleParams = Promise<{ locale: string }>;
type PageSearchParams = Promise<Record<string, string | string[] | undefined>>;

function getFirstQueryValue(value: string | string[] | undefined): string | undefined {
    if (Array.isArray(value)) {
        return value[0];
    }

    return value;
}

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
    const { locale } = await params;

    if (!hasLocale(locale)) {
        return { title: "Pokédex Explorer" };
    }

    const dictionary = await getDictionary(locale as Locale);

    return {
        title: dictionary.appName,
        description: dictionary.heroDescription,
    };
}

export default async function LocaleHome({
    params,
    searchParams,
}: {
    params: LocaleParams;
    searchParams: PageSearchParams;
}) {
    const { locale } = await params;
    const resolvedSearchParams = await searchParams;

    if (!hasLocale(locale)) {
        notFound();
    }

    const dictionary = await getDictionary(locale);
    const query = getFirstQueryValue(resolvedSearchParams.q) ?? "";
    const result = await getPokemonPage(query, 1);

    return (
        <section className="space-y-8 py-2 sm:py-4 lg:py-6">
            <div className="overflow-hidden rounded-4xl border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur-xl sm:p-8 lg:p-10">
                <div className="max-w-3xl space-y-4">
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-300">
                        {dictionary.heroEyebrow}
                    </p>
                    <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                        {dictionary.heroTitle}
                    </h1>
                    <p className="max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                        {dictionary.heroDescription}
                    </p>
                </div>

                <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <PokemonSearch
                        initialQuery={query}
                        basePath={`/${locale}`}
                        label={dictionary.searchLabel}
                        placeholder={dictionary.searchPlaceholder}
                    />
                    <div className="flex flex-wrap gap-2 text-xs text-slate-300">
                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">
                            {dictionary.totalPokemon} {result.total}
                        </span>
                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">
                            {dictionary.pageLabel} {result.currentPage}
                        </span>
                        {query.length > 0 ? (
                            <span className="rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-2 text-sky-100">
                                {dictionary.searchQuery}: {query}
                            </span>
                        ) : null}
                    </div>
                </div>
            </div>

            <PokemonInfiniteList
                locale={locale}
                basePath={`/${locale}`}
                initialItems={result.items}
                initialQuery={query}
                initialPage={result.currentPage}
                initialHasMore={result.hasMore}
                title={dictionary.listEmptyTitle}
                description={dictionary.listEmptyDescription}
                loadedLabel={dictionary.loadedPokemon}
                pageLabel={dictionary.pageLabel}
                queryLabel={dictionary.searchQuery}
                loadMoreLabel={dictionary.loadMore}
                loadingMoreLabel={dictionary.loadingMore}
                loadMoreErrorLabel={dictionary.loadMoreError}
                retryLabel={dictionary.retry}
                endOfListLabel={dictionary.endOfList}
            />
        </section>
    );
}
