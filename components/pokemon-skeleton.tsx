export function PokemonGridSkeleton() {
    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
                <div
                    key={index}
                    className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/75 p-4 animate-shimmer animate-fade-up"
                >
                    <div className="flex items-center justify-between gap-3">
                        <div className="h-6 w-20 rounded-full bg-white/10" />
                        <div className="h-6 w-20 rounded-full bg-white/10" />
                    </div>
                    <div className="mt-5 aspect-square rounded-3xl bg-white/10" />
                    <div className="mt-5 space-y-3">
                        <div className="h-5 w-2/3 rounded-full bg-white/10" />
                        <div className="flex gap-2">
                            <div className="h-6 w-16 rounded-full bg-white/10" />
                            <div className="h-6 w-16 rounded-full bg-white/10" />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

export function PokemonDetailSkeleton() {
    return (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div className="rounded-4xl border border-white/10 bg-slate-900/80 p-6 sm:p-8 animate-shimmer animate-fade-up">
                <div className="flex items-center justify-between">
                    <div className="h-6 w-20 rounded-full bg-white/10" />
                    <div className="h-6 w-40 rounded-full bg-white/10" />
                </div>
                <div className="mt-8 flex items-center justify-center rounded-[1.75rem] bg-white/5 px-4 py-8">
                    <div className="h-80 w-full max-w-88 rounded-full bg-white/10" />
                </div>
                <div className="mt-8 space-y-4">
                    <div className="h-10 w-2/3 rounded-full bg-white/10" />
                    <div className="grid gap-3 sm:grid-cols-3">
                        <div className="h-20 rounded-2xl bg-white/10" />
                        <div className="h-20 rounded-2xl bg-white/10" />
                        <div className="h-20 rounded-2xl bg-white/10" />
                    </div>
                </div>
            </div>
            <div className="space-y-6">
                <div className="animate-pulse rounded-4xl border border-white/10 bg-slate-900/80 p-6 sm:p-8">
                    <div className="h-7 w-44 rounded-full bg-white/10" />
                    <div className="mt-6 space-y-4">
                        {Array.from({ length: 6 }).map((_, index) => (
                            <div key={index} className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <div className="h-4 w-24 rounded-full bg-white/10" />
                                    <div className="h-4 w-10 rounded-full bg-white/10" />
                                </div>
                                <div className="h-3 rounded-full bg-white/10" />
                            </div>
                        ))}
                    </div>
                </div>
                <div className="rounded-4xl border border-white/10 bg-slate-900/80 p-6 sm:p-8 animate-shimmer animate-fade-up">
                    <div className="h-7 w-32 rounded-full bg-white/10" />
                    <div className="mt-5 flex gap-2">
                        <div className="h-10 w-20 rounded-full bg-white/10" />
                        <div className="h-10 w-20 rounded-full bg-white/10" />
                    </div>
                </div>
            </div>
        </div>
    );
}
