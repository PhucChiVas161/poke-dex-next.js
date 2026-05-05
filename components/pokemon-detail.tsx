"use client";

import Image from "next/image";
import { formatMetricValue, formatPokemonId, formatWeight, getTypeStyles, type PokemonDetailData } from "@/lib/pokemon";
import { PokemonStatBars } from "@/components/pokemon-stat-bars";

interface PokemonDetailProps {
    pokemon: PokemonDetailData;
    baseExperienceLabel: string;
    heightLabel: string;
    weightLabel: string;
    abilitiesLabel: string;
    statsEyebrow: string;
    statsTitle: string;
    typingEyebrow: string;
    typingTitle: string;
    noArtworkLabel: string;
    totalStatsLabel: string;
}

export function PokemonDetail({
    pokemon,
    baseExperienceLabel,
    heightLabel,
    weightLabel,
    abilitiesLabel,
    statsEyebrow,
    statsTitle,
    typingEyebrow,
    typingTitle,
    noArtworkLabel,
    totalStatsLabel,
}: PokemonDetailProps) {
    return (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] animate-scale-in">
            <section className="overflow-hidden rounded-4xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur-sm sm:p-8">
                <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
                        {formatPokemonId(pokemon.id)}
                    </span>
                    <div className="flex flex-wrap justify-end gap-2">
                        {pokemon.types.map((type) => (
                            <span
                                key={type}
                                className={`rounded-full border px-3 py-1 text-xs font-medium uppercase tracking-[0.22em] ${getTypeStyles(type)}`}
                            >
                                {type}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="mt-8 flex items-center justify-center rounded-[1.75rem] bg-[radial-gradient(circle_at_top,rgba(14,165,233,0.18),transparent_60%)] px-4 py-8 animate-fade-up delay-150">
                    {pokemon.imageUrl ? (
                        <Image
                            src={pokemon.imageUrl}
                            alt={pokemon.displayName}
                            width={420}
                            height={420}
                            priority
                            className="h-auto w-full max-w-88 object-contain drop-shadow-[0_24px_48px_rgba(15,23,42,0.45)]"
                        />
                    ) : (
                        <div className="flex h-80 w-full max-w-88 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm text-slate-400">
                            {noArtworkLabel}
                        </div>
                    )}
                </div>

                <div className="mt-8 space-y-5 animate-fade-up delay-300">
                    <div className="space-y-1">
                        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                            {pokemon.displayName}
                        </h2>
                        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                            {baseExperienceLabel} {pokemon.baseExperience}
                        </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-3">
                        <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">{heightLabel}</p>
                            <p className="mt-2 text-lg font-semibold text-white">
                                {formatMetricValue(pokemon.height, "m")}
                            </p>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">{weightLabel}</p>
                            <p className="mt-2 text-lg font-semibold text-white">{formatWeight(pokemon.weight)}</p>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">{abilitiesLabel}</p>
                            <p className="mt-2 text-lg font-semibold text-white">{pokemon.abilities.length}</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="space-y-6">
                <div className="rounded-4xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur-sm sm:p-8">
                    <div className="flex items-center justify-between gap-3">
                        <div>
                            <p className="text-sm uppercase tracking-[0.28em] text-sky-300">{statsEyebrow}</p>
                            <h3 className="mt-2 text-2xl font-semibold text-white">{statsTitle}</h3>
                        </div>
                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
                            {totalStatsLabel} {pokemon.stats.reduce((sum, stat) => sum + stat.value, 0)}
                        </span>
                    </div>

                    <div className="mt-6 animate-slide-left delay-150">
                        <PokemonStatBars stats={pokemon.stats} />
                    </div>
                </div>

                <div className="rounded-4xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur-sm sm:p-8">
                    <p className="text-sm uppercase tracking-[0.28em] text-sky-300">{typingEyebrow}</p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">{typingTitle}</h3>
                    <div className="mt-5 flex flex-wrap gap-2">
                        {pokemon.types.map((type) => (
                            <span
                                key={type}
                                className={`rounded-full border px-4 py-2 text-sm font-medium capitalize ${getTypeStyles(type)}`}
                            >
                                {type}
                            </span>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
