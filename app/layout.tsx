import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LocaleProvider from "@/components/LocaleProvider";
import LanguageToggle from "@/components/LanguageToggle";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  formatDetection: { telephone: false, date: false, email: false, address: false },
  title: {
    default: "RecipeShare — Discover & Share Home-Cooked Recipes",
    template: "%s | RecipeShare",
  },
  description:
    "Discover thousands of home-cooked recipes shared by real food lovers. Save your favorites, share your creations, and find tonight's dinner in seconds.",
  openGraph: {
    title: "RecipeShare — Discover & Share Home-Cooked Recipes",
    description:
      "Discover thousands of home-cooked recipes shared by real food lovers. Save your favorites, share your creations, and find tonight's dinner in seconds.",
    type: "website",
    siteName: "RecipeShare",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-[var(--background)] text-[var(--foreground)] font-sans antialiased min-h-screen flex flex-col">
        <LocaleProvider>
          <LanguageToggle />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}