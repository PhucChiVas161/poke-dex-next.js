export default function Loading() {
    return (
        <section className="space-y-8 py-2 sm:py-4 lg:py-6">
            <div className="overflow-hidden rounded-4xl border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur-xl sm:p-8 lg:p-10">
                <div className="max-w-3xl space-y-4">
                    <div className="h-4 w-48 animate-pulse rounded-full bg-white/10" />
                    <div className="h-12 w-full max-w-3xl animate-pulse rounded-2xl bg-white/10" />
                    <div className="h-6 w-full max-w-2xl animate-pulse rounded-full bg-white/10" />
                </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {Array.from({ length: 8 }).map((_, index) => (
                    <div
                        key={index}
                        className="h-80 animate-pulse rounded-3xl border border-white/10 bg-slate-900/75"
                    />
                ))}
            </div>
        </section>
    );
}
