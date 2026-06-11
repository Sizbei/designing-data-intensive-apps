import type { Metadata } from "next";
import { IBM_Plex_Sans, Source_Serif_4, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Designing Data-Intensive Applications - Interactive",
  description: "An interactive exploration of the principles behind reliable, scalable, and maintainable systems based on Martin Kleppmann's book.",
  authors: [{ name: "Interactive DDIA" }],
  openGraph: {
    title: "Designing Data-Intensive Applications - Interactive",
    description: "Explore data systems through interactive visualizations and simulations",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${ibmPlexSans.variable} ${sourceSerif.variable} ${jetbrainsMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
