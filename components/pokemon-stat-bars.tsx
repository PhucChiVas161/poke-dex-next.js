import { formatStatName, getStatColorClass, type PokemonStatEntry } from "@/lib/pokemon";

interface PokemonStatBarsProps {
    stats: PokemonStatEntry[];
}

export function PokemonStatBars({ stats }: PokemonStatBarsProps) {
    return (
        <div className="space-y-4">
            {stats.map((stat) => {
                const percentage = Math.min(100, Math.round((stat.value / 255) * 100));

                return (
                    <div key={stat.name} className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                            <span className="font-medium text-slate-200">{formatStatName(stat.name)}</span>
                            <span className="text-slate-400">{stat.value}</span>
                        </div>
                        <div className="h-3 overflow-hidden rounded-full bg-white/5">
                            <div
                                className={`h-full rounded-full ${getStatColorClass(stat.name)}`}
                                style={{ width: `${percentage}%` }}
                            />
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
