import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import "./globals.css";

const anek = localFont({
  src: "../fonts/anek-latin.woff2",
  variable: "--font-anek",
  weight: "100 800",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});

const devanagari = localFont({
  src: "../fonts/anek-devanagari.woff2",
  variable: "--font-deva",
  weight: "400 700",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0900-097F, U+1CD0-1CF9, U+200C-200D, U+20B9, U+25CC, U+A830-A839, U+A8E0-A8FF" }],
});

const instrument = localFont({
  src: "../fonts/instrument-sans.woff2",
  variable: "--font-instrument",
  weight: "400 700",
  declarations: [{ prop: "font-stretch", value: "75% 100%" }],
});

const description =
  "Professional website development services in Gorakhpur, Uttar Pradesh. Sandesh Tech Soft (P) Ltd. offers custom web solutions to boost your online presence.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Web & Software Developers in Gorakhpur | Sandesh Tech Soft (P) Ltd.",
    template: "%s | Sandesh Tech Soft",
  },
  description,
  keywords: [
    "website development company in Gorakhpur",
    "web developer in Gorakhpur",
    "college management software",
    "school management software",
    "ASP.NET development",
    "SEO services Gorakhpur",
  ],
  openGraph: { type: "website", siteName: site.name, description, images: ["/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#faf8f4" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${anek.variable} ${devanagari.variable} ${instrument.variable}`}>
      <body>{children}</body>
    </html>
  );
}
