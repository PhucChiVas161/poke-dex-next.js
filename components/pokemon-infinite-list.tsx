"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PokemonGrid } from "@/components/pokemon-grid";
import type { Locale } from "@/lib/i18n";
import type { PokemonCardData } from "@/lib/pokemon";

interface PokemonPageResponse {
    items: PokemonCardData[];
    total: number;
    currentPage: number;
    totalPages: number;
    pageSize: number;
    query: string;
    hasMore: boolean;
}

interface PokemonInfiniteListProps {
    locale: Locale;
    basePath: string;
    initialItems: PokemonCardData[];
    initialQuery: string;
    initialPage: number;
    initialHasMore: boolean;
    title: string;
    description: string;
    loadedLabel: string;
    pageLabel: string;
    queryLabel: string;
    loadMoreLabel: string;
    loadingMoreLabel: string;
    loadMoreErrorLabel: string;
    retryLabel: string;
    endOfListLabel: string;
}

async function fetchPokemonPage(query: string, page: number): Promise<PokemonPageResponse> {
    const params = new URLSearchParams();

    if (query.trim().length > 0) {
        params.set("q", query.trim());
    }

    params.set("page", page.toString());

    const response = await fetch(`/api/pokemon?${params.toString()}`);

    if (!response.ok) {
        throw new Error("Failed to load Pokémon page");
    }

    return response.json() as Promise<PokemonPageResponse>;
}

export function PokemonInfiniteList({
    locale,
    basePath,
    initialItems,
    initialQuery,
    initialPage,
    initialHasMore,
    title,
    description,
    loadedLabel,
    pageLabel,
    queryLabel,
    loadMoreLabel,
    loadingMoreLabel,
    loadMoreErrorLabel,
    retryLabel,
    endOfListLabel,
}: PokemonInfiniteListProps) {
    const [items, setItems] = useState(initialItems);
    const [currentPage, setCurrentPage] = useState(initialPage);
    const [hasMore, setHasMore] = useState(initialHasMore);
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const sentinelRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        setItems(initialItems);
        setCurrentPage(initialPage);
        setHasMore(initialHasMore);
        setIsLoading(false);
        setErrorMessage(null);
    }, [initialHasMore, initialItems, initialPage, locale]);

    const loadNextPage = useCallback(async (): Promise<void> => {
        if (isLoading || !hasMore) {
            return;
        }

        setIsLoading(true);
        setErrorMessage(null);

        try {
            const nextPage = currentPage + 1;
            const result = await fetchPokemonPage(initialQuery, nextPage);
            setItems((currentItems) => [...currentItems, ...result.items]);
            setCurrentPage(result.currentPage);
            setHasMore(result.hasMore);
        } catch {
            setErrorMessage(loadMoreErrorLabel);
        } finally {
            setIsLoading(false);
        }
    }, [currentPage, hasMore, initialQuery, isLoading, loadMoreErrorLabel]);

    useEffect(() => {
        const sentinel = sentinelRef.current;

        if (!sentinel || !hasMore || isLoading || errorMessage) {
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                const [entry] = entries;

                if (entry?.isIntersecting) {
                    void loadNextPage();
                }
            },
            { rootMargin: "300px" },
        );

        observer.observe(sentinel);

        return () => observer.disconnect();
    }, [errorMessage, hasMore, isLoading, loadNextPage]);

    const totalLoaded = items.length;

    return (
        <section className="space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">
                    {loadedLabel}: {totalLoaded}
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">
                    {pageLabel}: {currentPage}
                </span>
                {initialQuery.length > 0 ? (
                    <span className="rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-2 text-sky-100">
                        {queryLabel}: {initialQuery}
                    </span>
                ) : null}
            </div>

            <PokemonGrid pokemon={items} title={title} description={description} basePath={basePath} />

            {items.length === 0 ? null : (
                <div className="space-y-3 text-center text-sm text-slate-300">
                    {errorMessage ? <p className="text-rose-200">{errorMessage}</p> : null}
                    {hasMore ? (
                        <div
                            ref={sentinelRef}
                            className="flex min-h-16 items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/5 px-4 py-4 animate-fade-up"
                        >
                            {errorMessage ? (
                                <div className="flex flex-col items-center gap-3">
                                    <p className="text-rose-200">{errorMessage}</p>
                                    <button
                                        type="button"
                                        onClick={() => void loadNextPage()}
                                        className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/15"
                                    >
                                        {retryLabel}
                                    </button>
                                </div>
                            ) : (
                                <span>{isLoading ? loadingMoreLabel : loadMoreLabel}</span>
                            )}
                        </div>
                    ) : (
                        <p className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4">{endOfListLabel}</p>
                    )}
                </div>
            )}
        </section>
    );
}
