import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ComparisonProvider } from "@/services/comparison/comparisonStore";
import { AgentProvider } from "@/services/ai/agentStore";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jackton | National Property Marketplace",
  description: "Platform properti nasional tercanggih dengan Tur 3D dan integrasi CRM Developer. Solusi transparan untuk pembeli dan efisiensi opex untuk pengembang Indonesia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white dark:bg-black">
        <AgentProvider>
          <ComparisonProvider>
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </ComparisonProvider>
        </AgentProvider>
      </body>
    </html>
  );
}
