import type { Metadata } from "next";
import { Outfit, Fraunces } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import LocalizationProvider from "../locales/localization-provider";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
});

export const metadata: Metadata = {
  title: "Josefine Eriksson – Fullstack Developer & Product Engineer",
  description:
    "Portfolio för Josefine Eriksson – fullstackutvecklare med bakgrund inom UX/UI, produktutveckling och design.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sv" className={`${outfit.variable} ${fraunces.variable}`}>
      <body className="h-full font-sans m-0 p-0 bg-background text-foreground antialiased">
        <LocalizationProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </LocalizationProvider>
      </body>
    </html>
  );
}
