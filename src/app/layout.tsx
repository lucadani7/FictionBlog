import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { BrandLogo } from "@/components/BrandLogo";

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
        default: "FictionBlog",
        template: "%s | FictionBlog",
    },
    description: "Literary works, chapters, and series.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
            suppressHydrationWarning
        >
        <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <header className="border-b border-zinc-200/80 dark:border-zinc-800">
            <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
                <BrandLogo />
            </div>
        </header>
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
            {children}
        </main>
        </body>
        </html>
    );
}