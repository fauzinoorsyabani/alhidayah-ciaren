import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Islamic School Al-Hidayah Ciaren | TKQ · TPQ · MDTA · PAUD — Ciawi",
  description:
    "Lembaga pendidikan Islam terpadu di Kp. Ciaren, Kec. Ciawi, Tasikmalaya: PAUD, TKQ, TPQ, MDTA/MDTU, Munaqosah Al-Qur'an, Pengajian Gappuci, dan Kafilah FASI XIII 2027.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#030906] text-[#f3f7f4] selection:bg-emerald-500/30 selection:text-amber-200">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
