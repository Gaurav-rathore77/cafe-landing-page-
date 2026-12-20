import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";

import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
});

const description =
  "JP Cafe is a neighbourhood cafe and restaurant where considered coffee, seasonal plates and unhurried moments come together.";

export const metadata: Metadata = {
  metadataBase: new URL("https://jpcafe.example"),
  applicationName: "JP Cafe",
  alternates: { canonical: "/" },
  title: {
    default: "JP Cafe | Coffee, Crafted with Intention",
    template: "%s | JP Cafe",
  },
  description,
  keywords: [
    "JP Cafe",
    "specialty coffee",
    "neighbourhood cafe",
    "seasonal dining",
    "brunch",
    "restaurant",
  ],
  authors: [{ name: "JP Cafe" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "JP Cafe",
    url: "/",
    title: "JP Cafe | Coffee, Crafted with Intention",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "JP Cafe | Coffee, Crafted with Intention",
    description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="min-h-screen bg-cream font-body text-espresso antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-espresso focus:px-5 focus:py-3 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
