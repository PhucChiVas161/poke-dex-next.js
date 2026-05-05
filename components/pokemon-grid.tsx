"use client";

import { EmptyState } from "@/components/empty-state";
import { PokemonCard } from "@/components/pokemon-card";
import type { PokemonCardData } from "@/lib/pokemon";

interface PokemonGridProps {
    pokemon: PokemonCardData[];
    title: string;
    description: string;
    basePath: string;
}

export function PokemonGrid({ pokemon, title, description, basePath }: PokemonGridProps) {
    if (pokemon.length === 0) {
        return <EmptyState title={title} description={description} />;
    }

    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {pokemon.map((item, idx) => (
                <PokemonCard
                    key={item.name}
                    pokemon={item}
                    href={`${basePath}/pokemon/${item.name}`}
                    style={{ animationDelay: `${idx * 90}ms` }}
                />
            ))}
        </div>
    );
}
