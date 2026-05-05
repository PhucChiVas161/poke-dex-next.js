import Link from "next/link";

export default function NotFound() {
    return (
        <section className="flex min-h-[70vh] items-center justify-center py-10">
            <div className="w-full max-w-2xl rounded-3xl border border-white/10 bg-slate-900/70 px-6 py-14 text-center shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-300">Not found</p>
                <h2 className="mt-4 text-3xl font-semibold text-white">We could not find that Pokémon.</h2>
                <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-slate-300">
                    The route may be invalid or the Pokémon name is not available in the API.
                </p>
                <Link
                    href="/"
                    className="mt-8 inline-flex items-center justify-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
                >
                    Back to Pokédex
                </Link>
            </div>
        </section>
    );
}
