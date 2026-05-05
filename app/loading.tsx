import { PokemonGridSkeleton } from "@/components/pokemon-skeleton";

export default function Loading() {
    return (
        <section className="space-y-8 py-2 sm:py-4 lg:py-6">
            <div className="animate-pulse rounded-4xl border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur-xl sm:p-8 lg:p-10">
                <div className="h-5 w-56 rounded-full bg-white/10" />
                <div className="mt-4 h-16 w-full max-w-4xl rounded-3xl bg-white/10" />
                <div className="mt-8 flex flex-wrap gap-2">
                    <div className="h-10 w-40 rounded-full bg-white/10" />
                    <div className="h-10 w-24 rounded-full bg-white/10" />
                    <div className="h-10 w-28 rounded-full bg-white/10" />
                </div>
            </div>

            <PokemonGridSkeleton />
        </section>
    );
}
