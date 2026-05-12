import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Detached — Studio de Yoga à Paris",
  description:
    "Revenez à l'essentiel. Un espace pour ralentir, respirer et retrouver l'équilibre. Cours de yoga pour tous les niveaux à Paris.",
  keywords: "yoga, paris, studio yoga, hatha yoga, vinyasa, yin yoga, méditation",
  openGraph: {
    title: "Detached — Studio de Yoga à Paris",
    description: "Revenez à l'essentiel.",
    url: "https://detached.fr",
    siteName: "Detached",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${playfair.variable} ${inter.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
