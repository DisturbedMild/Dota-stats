import React from "react";
import type { Metadata, Viewport } from "next";
import { Inter, Rajdhani } from "next/font/google";

import { APIContextProvider } from "@/common/context/api-context";
import ReactQueryProvider from "@/common/utils/ReactQueryProvider";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { SearchProvider } from "@/components/layout/search/SearchContext";

import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Rajdhani({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Dota Stats", template: "%s · Dota Stats" },
  description: "Dota 2 heroes, items, pro teams and match statistics.",
};

export const viewport: Viewport = {
  themeColor: "#090b10",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body className="flex min-h-screen flex-col">
        <ReactQueryProvider>
          <APIContextProvider>
            <SearchProvider>
              <a
                href="#content"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-brand focus:px-3 focus:py-2"
              >
                Skip to content
              </a>
              <Header />
              <main id="content" className="container flex-1 py-6 sm:py-8">
                {children}
              </main>
              <Footer />
            </SearchProvider>
          </APIContextProvider>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
