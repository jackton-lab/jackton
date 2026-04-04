import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/site-header";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Jackton — Marketplace properti developer & owner",
  description:
    "Tanpa broker. Tanpa double listing. Jackton App untuk pencarian; Jackton Developer untuk mengelola inventori.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="min-h-screen font-sans antialiased">
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
