import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getSocialLinks } from "@/lib/api";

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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Fetch social links for footer - Server Component
  let socialLinks: Awaited<ReturnType<typeof getSocialLinks>> = [];
  try {
    socialLinks = await getSocialLinks();
  } catch {
    // Silent fail - footer will work without social links
  }

  return (
    <html lang="fr" data-scroll-behavior="smooth">
      <body className={`${inter.variable} ${outfit.variable} font-sans antialiased bg-white`}>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer socialLinks={socialLinks} />
        </div>
      </body>
    </html>
  );
}
