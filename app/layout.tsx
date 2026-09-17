import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";
import BackToTop from "@/components/back-to-top";
import { ThemeProvider } from "@/components/theme-provider";
import CanvasBackground from "@/components/animations/canvas-background";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    metadataBase: new URL("http://localhost:3000"),

    title: {
        default: "Vu Duc Anh | Frontend Developer",
        template: "%s | Vu Duc Anh",
    },

    description:
        "Portfolio of Vu Duc Anh — Frontend Developer specializing in React, Next.js and TypeScript.",

    keywords: [
        "Vu Duc Anh",
        "Frontend Developer",
        "React",
        "Next.js",
        "TypeScript",
        "Web Developer",
        "Portfolio",
    ],

    authors: [
        {
            name: "Vu Duc Anh",
        },
    ],

    creator: "Vu Duc Anh",

    openGraph: {
        type: "website",
        locale: "en_US",
        title: "Vu Duc Anh | Frontend Developer",
        description:
            "Portfolio of Vu Duc Anh — Frontend Developer specializing in React, Next.js and TypeScript.",
        siteName: "Vu Duc Anh Portfolio",
    },

    robots: {
        index: true,
        follow: true,
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            suppressHydrationWarning
        >
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased`}
            >
                <ThemeProvider
                    attribute="class"
                    defaultTheme="system"
                    enableSystem
                    disableTransitionOnChange
                >
                    <CanvasBackground />

                    {children}
                    <BackToTop />
                </ThemeProvider>
            </body>
        </html>
    );
}