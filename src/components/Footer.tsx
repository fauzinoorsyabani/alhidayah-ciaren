"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SCHOOL_INFO } from "@/data/schoolData";

export function Footer() {
  const { locale } = useLanguage();

  return (
    <footer className="relative border-t border-amber-400/15 bg-[#020604] mt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-5 w-5 text-amber-300" />
            <span className="text-lg font-bold gold-gradient-text">{SCHOOL_INFO.name}</span>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            {locale === "id"
              ? "Lembaga pendidikan Islam terpadu PAUD, TKQ, TPQ, dan MDTA/MDTU yang mencetak generasi Qur'ani, berakhlak mulia, dan berprestasi di Kp. Ciaren."
              : "Integrated Islamic school (PAUD, TKQ, TPQ, MDTA/MDTU) nurturing a Qur'anic generation of noble character and excellence in Kp. Ciaren."}
          </p>
          <div className="flex items-start gap-2 text-xs text-emerald-300/90">
            <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-amber-300" />
            <span>{SCHOOL_INFO.location}</span>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xs font-mono uppercase tracking-widest text-amber-300">
            {locale === "id" ? "Navigasi" : "Navigation"}
          </h3>
          <ul className="space-y-2 text-sm text-slate-300">
            <li>
              <Link href="/" className="hover:text-emerald-300 transition">
                {locale === "id" ? "Beranda Utama" : "Main Landing"}
              </Link>
            </li>
            <li>
              <Link href="/programs" className="hover:text-emerald-300 transition">
                {locale === "id" ? "Program & Kurikulum FASI" : "Programs & FASI Curriculum"}
              </Link>
            </li>
            <li>
              <Link href="/events" className="hover:text-emerald-300 transition">
                {locale === "id" ? "Arsip 2023–2026 & Galeri" : "2023–2026 Archive & Gallery"}
              </Link>
            </li>
            <li>
              <Link href="/quotes" className="hover:text-emerald-300 transition">
                {locale === "id" ? "Hadits & Hikmah Islami" : "Hadith & Islamic Wisdom"}
              </Link>
            </li>
            <li>
              <a href="/presentation.html" className="text-amber-300 hover:text-amber-200 transition">
                {locale === "id" ? "Slide Presentasi 16:9 ↗" : "16:9 Presentation Deck ↗"}
              </a>
            </li>
            <li>
              <a href="/curriculum-diagram.html" className="text-emerald-300 hover:text-emerald-200 transition">
                {locale === "id" ? "Diagram Kurikulum SVG ↗" : "Curriculum SVG Diagram ↗"}
              </a>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-xs font-mono uppercase tracking-widest text-amber-300">
            {locale === "id" ? "Doa & Harapan" : "Prayer & Vision"}
          </h3>
          <p dir="rtl" lang="ar" className="font-arabic text-xl text-right text-amber-200">
            رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ
          </p>
          <p className="text-xs text-slate-400 italic">
            {locale === "id"
              ? "“Ya Tuhan kami, anugerahkanlah kepada kami pasangan kami dan keturunan kami sebagai penyenang hati (kami).” (QS. Al-Furqan: 74)"
              : "“Our Lord, grant us from among our spouses and offspring comfort to our eyes.” (QS. Al-Furqan: 74)"}
          </p>
        </div>
      </div>

      <div className="border-t border-white/5 py-5 px-4 text-center text-xs text-slate-500 font-mono">
        © 2026 {SCHOOL_INFO.shortName} · Kp. Ciaren, Kec. Ciawi, Tasikmalaya · Built with Next.js & AVIF/WebP
      </div>
    </footer>
  );
}
