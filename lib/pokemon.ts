export interface PokemonStatEntry {
    name: string;
    label: string;
    value: number;
}

export interface PokemonCardData {
    id: number;
    name: string;
    displayName: string;
    imageUrl: string | null;
    types: string[];
}

export interface PokemonDetailData extends PokemonCardData {
    height: number;
    weight: number;
    baseExperience: number;
    abilities: string[];
    stats: PokemonStatEntry[];
}

export const POKEMON_PAGE_SIZE = 24;
export const FULL_LIST_LIMIT = 5000;

export function capitalizeWords(value: string): string {
    return value
        .split(/[-\s]+/)
        .filter(Boolean)
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

export function formatPokemonId(id: number): string {
    return `#${id.toString().padStart(4, "0")}`;
}

export function formatPokemonName(name: string): string {
    return capitalizeWords(name);
}

export function formatMetricValue(value: number, unit: string): string {
    return `${(value / 10).toFixed(1)} ${unit}`;
}

export function formatWeight(value: number): string {
    return `${(value / 10).toFixed(1)} kg`;
}

export function formatStatName(name: string): string {
    switch (name) {
        case "hp":
            return "HP";
        case "attack":
            return "Attack";
        case "defense":
            return "Defense";
        case "special-attack":
            return "Sp. Atk";
        case "special-defense":
            return "Sp. Def";
        case "speed":
            return "Speed";
        default:
            return capitalizeWords(name.replace(/-/g, " "));
    }
}

export function getStatColorClass(statName: string): string {
    switch (statName) {
        case "hp":
            return "bg-rose-400";
        case "attack":
            return "bg-orange-400";
        case "defense":
            return "bg-emerald-400";
        case "special-attack":
            return "bg-sky-400";
        case "special-defense":
            return "bg-violet-400";
        case "speed":
            return "bg-amber-300";
        default:
            return "bg-cyan-400";
    }
}

export const TYPE_STYLES: Record<string, string> = {
    normal: "border-slate-400/30 bg-slate-400/15 text-slate-100",
    fire: "border-orange-400/30 bg-orange-400/15 text-orange-100",
    water: "border-sky-400/30 bg-sky-400/15 text-sky-100",
    electric: "border-yellow-300/30 bg-yellow-300/15 text-yellow-100",
    grass: "border-emerald-400/30 bg-emerald-400/15 text-emerald-100",
    ice: "border-cyan-300/30 bg-cyan-300/15 text-cyan-100",
    fighting: "border-red-400/30 bg-red-400/15 text-red-100",
    poison: "border-fuchsia-400/30 bg-fuchsia-400/15 text-fuchsia-100",
    ground: "border-amber-400/30 bg-amber-400/15 text-amber-100",
    flying: "border-indigo-300/30 bg-indigo-300/15 text-indigo-100",
    psychic: "border-pink-400/30 bg-pink-400/15 text-pink-100",
    bug: "border-lime-400/30 bg-lime-400/15 text-lime-100",
    rock: "border-stone-400/30 bg-stone-400/15 text-stone-100",
    ghost: "border-violet-400/30 bg-violet-400/15 text-violet-100",
    dragon: "border-blue-400/30 bg-blue-400/15 text-blue-100",
    dark: "border-zinc-400/30 bg-zinc-400/15 text-zinc-100",
    steel: "border-cyan-400/30 bg-cyan-400/15 text-cyan-100",
    fairy: "border-rose-300/30 bg-rose-300/15 text-rose-50",
};

export function getTypeStyles(typeName: string): string {
    return TYPE_STYLES[typeName] ?? "border-white/10 bg-white/10 text-white";
}
