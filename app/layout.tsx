import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ThemeScript } from "@/components/ui/ThemeProvider";
import { SITE } from "@/data/content";
import "./globals.css";

const syne = Syne({ subsets: ["latin"], variable: "--font-syne", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });

const description =
  "Studio digital entre Paris et Yaoundé : identités visuelles, sites web et outils IA pour les entreprises, les startups et les événements.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "KANORA | Studio branding, web et IA",
    template: "%s | KANORA Studio",
  },
  description,
  openGraph: { siteName: "KANORA Studio", locale: "fr_FR", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${syne.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <a href="#contenu" className="sr-only z-[60] rounded-full bg-sun px-5 py-3 text-night focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Aller au contenu
        </a>
        <Navbar />
        <main id="contenu">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
