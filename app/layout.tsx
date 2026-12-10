import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "./globals.css";

const openSans = Open_Sans({
    subsets: ["latin"],
    variable: "--font-open-sans",
});

export const metadata: Metadata = {
    title: "Sunbeam",
    description: "Sunbeam ABA Center",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body
                className={`${openSans.variable} font-openSans antialiased bg-white min-h-screen flex flex-col overflow-x-hidden`}
            >
                {children}
            </body>
        </html>
    );
}
