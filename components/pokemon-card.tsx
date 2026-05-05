"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { formatPokemonId, getTypeStyles, type PokemonCardData } from "@/lib/pokemon";

interface PokemonCardProps {
    pokemon: PokemonCardData;
    href: string;
    style?: CSSProperties;
}

export function PokemonCard({ pokemon, href, style }: PokemonCardProps) {
    const primaryType = pokemon.types[0] ?? "normal";

    return (
        <Link
            href={href}
            style={style}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/75 p-4 shadow-xl shadow-slate-950/20 transition duration-300 hover:-translate-y-1 hover:border-sky-400/30 hover:bg-slate-900/90 animate-fade-up transition-smooth"
        >
            <div
                className={`absolute inset-x-0 top-0 h-1 bg-linear-to-r ${
                    primaryType === "fire"
                        ? "from-orange-400 via-rose-400 to-amber-300"
                        : primaryType === "water"
                          ? "from-sky-400 via-cyan-400 to-blue-300"
                          : primaryType === "grass"
                            ? "from-emerald-400 via-lime-400 to-green-300"
                            : "from-sky-400 via-cyan-400 to-emerald-300"
                }`}
            />

            <div className="flex items-center justify-between gap-3">
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
                    {formatPokemonId(pokemon.id)}
                </span>
                <span
                    className={`rounded-full border px-3 py-1 text-xs font-medium capitalize ${getTypeStyles(primaryType)}`}
                >
                    {primaryType}
                </span>
            </div>

            <div className="mt-5 flex aspect-square items-center justify-center rounded-3xl bg-[radial-gradient(circle_at_top,rgba(14,165,233,0.18),transparent_55%)] p-4">
                {pokemon.imageUrl ? (
                    <Image
                        src={pokemon.imageUrl}
                        alt={pokemon.displayName}
                        width={240}
                        height={240}
                        className="h-44 w-44 object-contain transition duration-300 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-44 w-44 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm text-slate-400">
                        No artwork
                    </div>
                )}
            </div>

            <div className="mt-5 space-y-2">
                <p className="text-lg font-semibold tracking-tight text-white">{pokemon.displayName}</p>
                <div className="flex flex-wrap gap-2">
                    {pokemon.types.slice(0, 2).map((type) => (
                        <span
                            key={type}
                            className={`rounded-full border px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.24em] ${getTypeStyles(type)}`}
                        >
                            {type}
                        </span>
                    ))}
                </div>
            </div>
        </Link>
    );
}
