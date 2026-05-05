import "server-only";

import { isAxiosError } from "axios";
import { MainClient, type NamedAPIResourceList, type Pokemon } from "pokenode-ts";
import type { CacheOptions } from "axios-cache-interceptor";
import {
    FULL_LIST_LIMIT,
    POKEMON_PAGE_SIZE,
    formatPokemonName,
    formatStatName,
    type PokemonCardData,
    type PokemonDetailData,
    type PokemonStatEntry,
} from "@/lib/pokemon";

const cacheOptions: CacheOptions = {
    ttl: 1000 * 60 * 60,
    interpretHeader: false,
};

const client = new MainClient({
    cacheOptions,
});

function getArtworkUrl(pokemon: Pokemon): string | null {
    return (
        pokemon.sprites.other?.["official-artwork"].front_default ??
        pokemon.sprites.other?.home.front_default ??
        pokemon.sprites.front_default ??
        null
    );
}

function normalizePokemon(pokemon: Pokemon): PokemonDetailData {
    const stats: PokemonStatEntry[] = pokemon.stats.map((stat) => ({
        name: stat.stat.name,
        label: formatStatName(stat.stat.name),
        value: stat.base_stat,
    }));

    return {
        id: pokemon.id,
        name: pokemon.name,
        displayName: formatPokemonName(pokemon.name),
        imageUrl: getArtworkUrl(pokemon),
        types: pokemon.types
            .slice()
            .sort((left, right) => left.slot - right.slot)
            .map((item) => item.type.name),
        height: pokemon.height,
        weight: pokemon.weight,
        baseExperience: pokemon.base_experience,
        abilities: pokemon.abilities
            .slice()
            .sort((left, right) => left.slot - right.slot)
            .map((ability) => ability.ability.name),
        stats,
    };
}

function normalizeName(value: string): string {
    return value.trim().toLowerCase();
}

function parsePage(page: number): number {
    if (!Number.isFinite(page) || page < 1) {
        return 1;
    }

    return Math.floor(page);
}

function paginate<T>(items: T[], page: number, pageSize: number): T[] {
    const start = (page - 1) * pageSize;
    return items.slice(start, start + pageSize);
}

async function fetchPokemonByName(name: string): Promise<PokemonDetailData> {
    const pokemon = await client.pokemon.getPokemonByName(name);
    return normalizePokemon(pokemon);
}

async function fetchAllPokemonNames(): Promise<NamedAPIResourceList> {
    return client.pokemon.listPokemons(0, FULL_LIST_LIMIT);
}

export async function getPokemonCollection(
    query: string,
    page: number,
): Promise<{
    items: PokemonDetailData[];
    total: number;
    currentPage: number;
    totalPages: number;
    pageSize: number;
    query: string;
}> {
    const normalizedQuery = normalizeName(query);
    const currentPage = parsePage(page);

    if (normalizedQuery.length > 0) {
        const allPokemon = await fetchAllPokemonNames();
        const matchingNames = allPokemon.results.filter((resource) => resource.name.includes(normalizedQuery));
        const pageItems = paginate(matchingNames, currentPage, POKEMON_PAGE_SIZE);
        const items = await Promise.all(pageItems.map((resource) => fetchPokemonByName(resource.name)));

        return {
            items,
            total: matchingNames.length,
            currentPage,
            totalPages: matchingNames.length === 0 ? 0 : Math.ceil(matchingNames.length / POKEMON_PAGE_SIZE),
            pageSize: POKEMON_PAGE_SIZE,
            query: normalizedQuery,
        };
    }

    const offset = (currentPage - 1) * POKEMON_PAGE_SIZE;
    const pokemonList = await client.pokemon.listPokemons(offset, POKEMON_PAGE_SIZE);
    const items = await Promise.all(pokemonList.results.map((resource) => fetchPokemonByName(resource.name)));

    return {
        items,
        total: pokemonList.count,
        currentPage,
        totalPages: pokemonList.count === 0 ? 0 : Math.ceil(pokemonList.count / POKEMON_PAGE_SIZE),
        pageSize: POKEMON_PAGE_SIZE,
        query: "",
    };
}

export async function getPokemonPage(
    query: string,
    page: number,
): Promise<{
    items: PokemonDetailData[];
    total: number;
    currentPage: number;
    totalPages: number;
    pageSize: number;
    query: string;
    hasMore: boolean;
}> {
    const result = await getPokemonCollection(query, page);

    return {
        ...result,
        hasMore: result.currentPage < result.totalPages,
    };
}

export async function getPokemonDetail(name: string): Promise<PokemonDetailData> {
    return fetchPokemonByName(normalizeName(name));
}

export function isPokemonNotFoundError(error: unknown): boolean {
    return isAxiosError(error) && error.response?.status === 404;
}

export type { PokemonCardData, PokemonDetailData } from "@/lib/pokemon";
