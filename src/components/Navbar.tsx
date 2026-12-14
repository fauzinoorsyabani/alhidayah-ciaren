"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, Menu, X, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const NAV_LINKS = [
  { href: "/", label: { id: "Beranda", en: "Home" } },
  { href: "/programs", label: { id: "Program", en: "Programs" } },
  { href: "/events", label: { id: "Acara & Galeri", en: "Events & Gallery" } },
  { href: "/quotes", label: { id: "Hadits & Hikmah", en: "Hadith & Wisdom" } },
];

export function Navbar() {
  const pathname = usePathname();
  const { locale, toggleLocale, t } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6">
      <nav className="mx-auto max-w-6xl glass-card rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/30 to-amber-500/20 border border-amber-400/40 shadow-inner">
            <Sparkles className="h-5 w-5 text-amber-300 transition-transform duration-500 group-hover:rotate-45" />
          </div>
          <div className="leading-tight">
            <span className="block text-sm sm:text-base font-bold tracking-tight gold-gradient-text">
              Al-Hidayah Ciaren
            </span>
            <span className="block text-[11px] font-mono uppercase tracking-widest text-emerald-300/80">
              TKQ · TPQ · MDTA · Ciawi
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? "bg-emerald-500/20 text-amber-300 border border-amber-400/30"
                    : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {t(link.label)}
              </Link>
            );
          })}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleLocale}
            aria-label="Toggle language"
            className="flex items-center gap-1.5 rounded-xl border border-amber-400/30 bg-emerald-950/60 px-3 py-1.5 text-xs font-mono font-semibold text-amber-200 hover:border-amber-300/60 hover:bg-emerald-900/60 transition cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5 text-emerald-400" />
            <span>{locale === "id" ? "ID" : "EN"}</span>
          </button>

          <Link
            href="/#daftar"
            className="hidden sm:inline-flex items-center rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 px-4 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 hover:from-emerald-400 hover:to-emerald-500 transition"
          >
            {locale === "id" ? "Daftar Santri" : "Enroll Now"}
          </Link>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="md:hidden rounded-xl border border-white/10 p-2 text-slate-200 hover:bg-white/5"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {open && (
        <div className="md:hidden mx-auto mt-2 max-w-6xl glass-card rounded-2xl p-4 flex flex-col gap-2">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium ${
                  active
                    ? "bg-emerald-500/20 text-amber-300 border border-amber-400/30"
                    : "text-slate-200 hover:bg-white/5"
                }`}
              >
                {t(link.label)}
              </Link>
            );
          })}
          <Link
            href="/#daftar"
            onClick={() => setOpen(false)}
            className="mt-1 text-center rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 px-4 py-2.5 text-sm font-semibold text-slate-950"
          >
            {locale === "id" ? "Pendaftaran Santri Baru" : "New Student Registration"}
          </Link>
        </div>
      )}
    </header>
  );
}
