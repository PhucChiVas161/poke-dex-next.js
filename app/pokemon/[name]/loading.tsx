import { PokemonDetailSkeleton } from "@/components/pokemon-skeleton";

export default function Loading() {
    return (
        <section className="py-2 sm:py-4 lg:py-6">
            <div className="mb-6 space-y-3">
                <div className="h-5 w-40 rounded-full bg-white/10" />
                <div className="h-12 w-64 rounded-full bg-white/10" />
            </div>
            <PokemonDetailSkeleton />
        </section>
    );
}
