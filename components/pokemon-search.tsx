"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebouncedValue } from "@/hooks/use-debounced-value";

interface PokemonSearchProps {
    initialQuery: string;
    basePath: string;
    label: string;
    placeholder: string;
}

export function PokemonSearch({ initialQuery, basePath, label, placeholder }: PokemonSearchProps) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [value, setValue] = useState(initialQuery);
    const debouncedValue = useDebouncedValue(value, 350);

    useEffect(() => {
        setValue(initialQuery);
    }, [initialQuery]);

    useEffect(() => {
        const currentValue = searchParams.get("q") ?? "";

        if (debouncedValue.trim() === currentValue.trim()) {
            return;
        }

        const params = new URLSearchParams(searchParams.toString());
        const nextQuery = debouncedValue.trim();

        if (nextQuery.length > 0) {
            params.set("q", nextQuery);
        } else {
            params.delete("q");
        }

        params.delete("page");

        const queryString = params.toString();
        const targetPath = pathname.startsWith(basePath) ? pathname : basePath;
        router.replace(queryString.length > 0 ? `${targetPath}?${queryString}` : targetPath, {
            scroll: false,
        });
    }, [basePath, debouncedValue, pathname, router, searchParams]);

    return (
        <label className="block w-full max-w-xl">
            <span className="mb-2 block text-sm font-medium text-slate-300">{label}</span>
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 shadow-inner shadow-black/20 ring-1 ring-white/5 transition focus-within:border-sky-400/40 focus-within:ring-sky-400/20">
                <span className="text-slate-400">⌕</span>
                <input
                    value={value}
                    onChange={(event) => setValue(event.target.value)}
                    placeholder={placeholder}
                    className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                />
            </div>
        </label>
    );
}
