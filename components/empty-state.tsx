"use client";

import Link from "next/link";

interface EmptyStateProps {
    title: string;
    description: string;
    actionHref?: string;
    actionLabel?: string;
}

export function EmptyState({ title, description, actionHref, actionLabel }: EmptyStateProps) {
    return (
        <div className="rounded-3xl border border-dashed border-white/10 bg-white/5 px-6 py-14 text-center backdrop-blur-sm">
            <p className="text-lg font-semibold text-white">{title}</p>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-300">{description}</p>
            {actionHref && actionLabel ? (
                <div className="mt-6">
                    <Link
                        href={actionHref}
                        className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/15"
                    >
                        {actionLabel}
                    </Link>
                </div>
            ) : null}
        </div>
    );
}
