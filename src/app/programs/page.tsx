"use client";

import React from "react";
import Link from "next/link";
import { Award, BookMarked, CheckCircle2, Mic, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FASI_CURRICULUM_HIGHLIGHTS, PROGRAMS } from "@/data/schoolData";

export default function ProgramsPage() {
  const { locale, t } = useLanguage();

  return (
    <div className="pt-32 pb-16 px-4 sm:px-6 mx-auto max-w-6xl space-y-16">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-mono text-emerald-300">
          <Sparkles className="h-3.5 w-3.5 text-amber-300" />
          {locale === "id" ? "KURIKULUM & JENJANG" : "CURRICULUM & PATHWAYS"}
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
          {locale === "id" ? "Program Pendidikan " : "Educational Programs at "}
          <span className="gold-gradient-text">Al-Hidayah Ciaren</span>
        </h1>
        <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
          {locale === "id"
            ? "Kurikulum berjenjang dari pengenalan huruf hijaiyah (Iqra 1–6), tahsin & tilawah Al-Qur'an hingga Juz 21+, hafalan surah pendek, nadom keislaman, dan persiapan kafilah FASI XIII 2027."
            : "A tiered curriculum from Iqra 1–6 literacy, Qur'anic tahsin up to Juz 21+, short surah memorization, Islamic nadom, and FASI XIII 2027 competition readiness."}
        </p>
      </div>

      {/* 4 Program Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROGRAMS.map((prog) => (
          <div key={prog.id} className="glass-card glass-card-hover rounded-3xl p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-xs font-mono text-emerald-400">{prog.code}</span>
                <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-mono text-amber-200">
                  {t(prog.badge)}
                </span>
              </div>
              <h2 className="text-2xl font-bold text-white">{t(prog.title)}</h2>
              <p className="mt-1 text-sm font-medium text-emerald-300">{t(prog.subtitle)}</p>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed">{t(prog.description)}</p>
              <ul className="mt-5 space-y-2.5">
                {prog.highlights[locale].map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-400" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 text-xs font-mono text-slate-400">
              {locale === "id" ? "Rentang Usia" : "Age Group"}: {prog.ageRange}
            </div>
          </div>
        ))}
      </div>

      {/* FASI XIII & Munaqosah Spotlight */}
      <div className="glass-card rounded-3xl p-7 sm:p-10 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-amber-300">
              ROAD TO FASI XIII 2027 & MUNAQOSAH
            </span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-white">
              {t(FASI_CURRICULUM_HIGHLIGHTS.speechTitle)}
            </h2>
            <p className="mt-1 text-sm text-emerald-300 flex items-center gap-2">
              <Mic className="h-4 w-4 text-amber-300" />
              {t(FASI_CURRICULUM_HIGHLIGHTS.speechTheme)}
            </p>
          </div>
          <Link
            href="/events"
            className="rounded-xl border border-amber-400/35 bg-amber-400/10 px-4 py-2 text-xs font-mono text-amber-200 hover:bg-amber-400/20 transition"
          >
            {locale === "id" ? "Lihat Dokumentasi Pentas →" : "View Stage Archive →"}
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-emerald-400/20 bg-emerald-950/40 p-6">
            <h3 className="flex items-center gap-2 text-base font-bold text-white mb-4">
              <BookMarked className="h-4 w-4 text-emerald-400" />
              {locale === "id" ? "Target Hafalan Surah & Ayat Pilihan" : "Target Surah & Verse Memorization"}
            </h3>
            <div className="flex flex-wrap gap-2">
              {FASI_CURRICULUM_HIGHLIGHTS.surahs.map((s) => (
                <span
                  key={s}
                  className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-mono text-slate-200"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-amber-400/20 bg-emerald-950/40 p-6">
            <h3 className="flex items-center gap-2 text-base font-bold text-white mb-4">
              <Award className="h-4 w-4 text-amber-300" />
              {locale === "id" ? "Materi Nadom, Sholawat & Mars" : "Nadom, Sholawat & School Anthems"}
            </h3>
            <div className="flex flex-wrap gap-2">
              {FASI_CURRICULUM_HIGHLIGHTS.nadoms.map((n) => (
                <span
                  key={n}
                  className="rounded-lg border border-amber-400/20 bg-amber-400/5 px-3 py-1.5 text-xs font-mono text-amber-100"
                >
                  {n}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
