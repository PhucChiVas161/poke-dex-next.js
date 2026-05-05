"use client";

import { useEffect } from "react";
import { ErrorPanel } from "@/components/error-panel";

export default function PokemonError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <section className="flex min-h-[70vh] items-center justify-center py-10">
            <div className="w-full max-w-2xl">
                <ErrorPanel
                    title="Could not load Pokémon detail"
                    description="The API request for this Pokémon failed. Retry or go back to the list."
                    onRetry={reset}
                />
            </div>
        </section>
    );
}
