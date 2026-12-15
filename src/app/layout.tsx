import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import PwaRegistrar from "@/components/PwaRegistrar";

export const metadata: Metadata = {
  title: "Hustler Tools — Solve Everyday Hustle in 1 Click",
  description:
    "49+ fast, mobile-first, offline-ready tools for PDF conversion, AI writing, fake receipt checking, invoices, WhatsApp links, loans & more.",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#059669",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <PwaRegistrar />
        <Navbar />
        <main className="mx-auto max-w-6xl px-4 pb-16 pt-6">{children}</main>
        <footer className="border-t border-slate-200 bg-white py-8 text-center text-xs text-slate-500">
          <p className="font-semibold text-slate-700">Hustler Tools — Solve everyday hustle in 1 click</p>
          <p className="mt-1">Works offline • Mobile-first • Worldwide multi-currency support</p>
        </footer>
      </body>
    </html>
  );
}