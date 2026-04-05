import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { headers } from "next/headers";

export const metadata: Metadata = {
  title: "Jackton — Marketplace properti developer & owner",
  description: "Instagramnya properti Indonesia. Tanpa broker, tanpa iklan, pure organik.",
  icons: { icon: "/jackton-logo.svg", apple: "/jackton-logo.svg" },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const headersList = await headers();
  const pathname = headersList.get("x-pathname") ?? "";
  const isHome = pathname === "/" || pathname === "";

  return (
    <html lang="id">
      <body className="min-h-screen font-sans antialiased">
        {!isHome && <SiteHeader />}
        {children}
      </body>
    </html>
  );
}
