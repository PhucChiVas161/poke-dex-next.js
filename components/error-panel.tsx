import Link from "next/link";

interface ErrorPanelProps {
    title: string;
    description: string;
    onRetry?: () => void;
}

export function ErrorPanel({ title, description, onRetry }: ErrorPanelProps) {
    return (
        <div className="rounded-3xl border border-rose-400/20 bg-rose-500/10 px-6 py-14 text-center backdrop-blur-sm">
            <p className="text-lg font-semibold text-white">{title}</p>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-rose-100/80">{description}</p>
            <div className="mt-6 flex items-center justify-center gap-3">
                {onRetry ? (
                    <button
                        type="button"
                        onClick={onRetry}
                        className="inline-flex items-center justify-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
                    >
                        Try again
                    </button>
                ) : null}
                <Link
                    href="/"
                    className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/15"
                >
                    Back to home
                </Link>
            </div>
        </div>
    );
}
