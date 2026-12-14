"use client";

import React from "react";
import { BookOpen } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { HADITH_QUOTES } from "@/data/schoolData";
import { LoopingHadithDeck } from "@/components/LoopingHadithDeck";

export default function QuotesPage() {
  const { locale, t } = useLanguage();

  return (
    <div className="pt-32 pb-16 px-4 sm:px-6 mx-auto max-w-6xl space-y-14">
      <div className="space-y-4 max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-mono text-emerald-300">
          <BookOpen className="h-3.5 w-3.5 text-amber-300" />
          {locale === "id" ? "AL-QUR'AN & HADITS SHAHIH" : "QUR'AN & AUTHENTIC HADITH"}
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
          {locale === "id" ? "Mutiara Hadits & " : "Hadith & Islamic "}
          <span className="gold-gradient-text">
            {locale === "id" ? "Hikmah Santri" : "Wisdom Library"}
          </span>
        </h1>
        <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
          {locale === "id"
            ? "Kumpulan dalil Al-Qur'an dan Hadits Nabi Muhammad SAW yang menjadi landasan pendidikan di Islamic School Al-Hidayah Ciaren."
            : "Curated Qur'anic verses and authentic Prophetic traditions that inspire daily learning at Islamic School Al-Hidayah Ciaren."}
        </p>
      </div>

      <LoopingHadithDeck />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {HADITH_QUOTES.map((q) => (
          <div key={q.id} className="glass-card glass-card-hover rounded-3xl p-6 sm:p-7 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-mono text-emerald-300">
                {t(q.category)}
              </span>
              <span className="text-xs font-mono text-amber-300">{q.source}</span>
            </div>

            <p dir="rtl" lang="ar" className="font-arabic text-2xl leading-[1.9] text-right gold-gradient-text">
              {q.arabic}
            </p>
            <p className="text-xs font-mono italic text-emerald-300/80">{q.transliteration}</p>
            <blockquote className="text-base font-semibold text-white leading-relaxed">
              “{t(q.translation)}”
            </blockquote>
            <p className="text-xs sm:text-sm text-slate-300 border-l-2 border-amber-400/40 pl-3">
              {t(q.reflection)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
