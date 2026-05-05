import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PokemonDetail } from "@/components/pokemon-detail";
import { getDictionary, hasLocale, type Locale } from "@/lib/i18n";
import { getPokemonDetail, isPokemonNotFoundError } from "@/services/pokemon";

type LocaleParams = Promise<{ locale: string; name: string }>;

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
    const { locale, name } = await params;

    if (!hasLocale(locale)) {
        return { title: "Pokédex Explorer" };
    }

    try {
        const pokemon = await getPokemonDetail(name);
        const dictionary = await getDictionary(locale as Locale);

        return {
            title: `${pokemon.displayName} ${pokemon.id.toString().padStart(4, "0")}`,
            description: `${dictionary.detailEyebrow} ${pokemon.displayName}`,
        };
    } catch (error) {
        if (isPokemonNotFoundError(error)) {
            return { title: "Pokémon not found" };
        }

        throw error;
    }
}

export default async function PokemonDetailPage({ params }: { params: LocaleParams }) {
    const { locale, name } = await params;

    if (!hasLocale(locale)) {
        notFound();
    }

    const dictionary = await getDictionary(locale as Locale);

    try {
        const pokemon = await getPokemonDetail(name);

        return (
            <section className="py-2 sm:py-4 lg:py-6">
                <div className="mb-6 max-w-3xl space-y-3">
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-300">
                        {dictionary.detailEyebrow}
                    </p>
                    <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                        {pokemon.displayName}
                    </h1>
                </div>
                <PokemonDetail
                    pokemon={pokemon}
                    baseExperienceLabel={dictionary.detailBaseExperience}
                    heightLabel={dictionary.detailHeight}
                    weightLabel={dictionary.detailWeight}
                    abilitiesLabel={dictionary.detailAbilities}
                    statsEyebrow={dictionary.detailStatsEyebrow}
                    statsTitle={dictionary.detailStatsTitle}
                    typingEyebrow={dictionary.detailTypingEyebrow}
                    typingTitle={dictionary.detailTypingTitle}
                    noArtworkLabel={dictionary.noArtwork}
                    totalStatsLabel={dictionary.totalStats}
                />
            </section>
        );
    } catch (error) {
        if (isPokemonNotFoundError(error)) {
            notFound();
        }

        throw error;
    }
}
