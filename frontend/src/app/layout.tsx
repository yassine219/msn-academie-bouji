import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Outfit: geometric, modern, credible — better than Space Grotesk for education/institutional
const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "MSN Académie Bouji - Centre de Formation Professionnelle",
    template: "%s | MSN Académie Bouji",
  },
  description:
    "MSN Académie Bouji - Centre de formation professionnelle à Moknine, Monastir, Tunisie. Formations certifiées pour développer vos compétences et booster votre carrière.",
  keywords: ["formation professionnelle", "tunisie", "académie bouji", "msn", "moknine", "monastir", "certification"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" data-scroll-behavior="smooth">
      <body className={`${inter.variable} ${outfit.variable} font-sans antialiased bg-white`}>
        {children}
      </body>
    </html>
  );
}
