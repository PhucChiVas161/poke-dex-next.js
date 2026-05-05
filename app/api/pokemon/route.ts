import { NextResponse } from "next/server";
import { getPokemonPage } from "@/services/pokemon";

function getFirstValue(value: string | string[] | undefined): string {
    if (Array.isArray(value)) {
        return value[0] ?? "";
    }

    return value ?? "";
}

export async function GET(request: Request) {
    const url = new URL(request.url);
    const query = getFirstValue(url.searchParams.get("q") ?? undefined);
    const page = Number.parseInt(url.searchParams.get("page") ?? "1", 10);
    const result = await getPokemonPage(query, page);

    return NextResponse.json(result, {
        headers: {
            "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
    });
}
