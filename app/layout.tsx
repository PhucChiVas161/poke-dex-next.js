import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: {
        default: "Pokédex Explorer",
        template: "%s | Pokédex Explorer",
    },
    description: "Mini web app tra cứu Pokémon với cache, search, i18n và infinite scroll.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
            <body className="min-h-full bg-slate-950 text-slate-50" suppressHydrationWarning>
                <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,rgba(14,165,233,0.22),transparent_32%),radial-gradient(circle_at_right,rgba(251,146,60,0.14),transparent_24%),linear-gradient(180deg,#020617_0%,#0f172a_100%)]">
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/10" />
                    <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 pb-10 pt-6 sm:px-6 lg:px-8">
                        <main className="flex-1">{children}</main>
                    </div>
                </div>
            </body>
        </html>
    );
}
