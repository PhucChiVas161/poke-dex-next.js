"use client";

import { useEffect } from "react";
import { ErrorPanel } from "@/components/error-panel";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <section className="flex min-h-[70vh] items-center justify-center py-10">
            <div className="w-full max-w-2xl">
                <ErrorPanel
                    title="Something went wrong"
                    description="The Pokédex could not load right now. Retry the request or go back to the home page."
                    onRetry={reset}
                />
            </div>
        </section>
    );
}
