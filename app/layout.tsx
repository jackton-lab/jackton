import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Jackton — Marketplace properti developer & owner",
  description: "Instagramnya properti Indonesia. Tanpa broker, tanpa iklan, pure organik.",
  icons: { icon: "/jackton-logo.svg", apple: "/jackton-logo.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="min-h-screen font-sans antialiased bg-black text-white">
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
