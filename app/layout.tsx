import type { Metadata } from "next";
import { Syne, Hanken_Grotesk, Inter, Caveat } from "next/font/google";
import "@/app/styles/globals.css";

// Load Luxe Fonts
const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-hanken",
  display: "swap",
});

// Load Grandmaster Fonts
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

// Load Handwriting/Whiteboard Font
const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rathish Chess | Master the 64 Squares",
  description: "The elite roadmap for players climbing from 800 to 2400 Elo. Refined strategic pedagogy led by world-class Grandmasters.",
  keywords: "chess, rathish chess, grandmaster, chess puzzles, openings, chess tactics, chess roadmap",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        {/* Load Material Symbols Outlined for retroactive icon support */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${syne.variable} ${hanken.variable} ${inter.variable} ${caveat.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
