import { redirect } from "next/navigation";

type PokemonParams = Promise<{ name: string }>;

export default async function PokemonDetailPage({ params }: { params: PokemonParams }) {
    const { name } = await params;

    redirect(`/vi/pokemon/${name}`);
}
