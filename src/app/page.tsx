"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Compass,
  GraduationCap,
  MapPin,
  Sparkles,
  Users,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  MARQUEE_TOKENS,
  PROGRAMS,
  SCHOOL_INFO,
  TIMELINE_EVENTS,
} from "@/data/schoolData";
import { GeometricOrbit } from "@/components/GeometricOrbit";
import { LoopingHadithDeck } from "@/components/LoopingHadithDeck";
import { PhotoMarquee } from "@/components/PhotoMarquee";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function HomePage() {
  const { locale, t } = useLanguage();

  return (
    <div className="relative overflow-hidden">
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative min-h-[92vh] flex items-center pt-28 pb-20 px-4 sm:px-6">
        <GeometricOrbit />

        <div className="relative z-10 mx-auto max-w-6xl w-full">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-center max-w-4xl mx-auto space-y-6"
          >
            {/* Arabic Bismillah & Pill */}
            <div className="inline-flex flex-col items-center gap-2">
              <p dir="rtl" lang="ar" className="font-arabic text-2xl sm:text-3xl text-amber-200/95">
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </p>
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-emerald-950/70 px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-emerald-300 backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                Kp. Ciaren · Kec. Ciawi · Tasikmalaya
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08]">
              <span className="text-white">
                {locale === "id" ? "Membangun Generasi " : "Nurturing a "}
              </span>
              <span className="gold-gradient-text">
                {locale === "id" ? "Qur'ani" : "Qur'anic"}
              </span>
              <br />
              <span className="emerald-gradient-text">
                {locale === "id" ? "Berakhlak & Berprestasi" : "Noble & Excellent Generation"}
              </span>
            </h1>

            <p className="mx-auto max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
              {locale === "id"
                ? "Islamic School Al-Hidayah Ciaren memadukan pendidikan PAUD, TKQ, TPQ, dan MDTA/MDTU dengan tradisi Pengajian Gappuci, Munaqosah Al-Qur'an, serta pembinaan Kafilah FASI XIII."
                : "Islamic School Al-Hidayah Ciaren unites PAUD, TKQ, TPQ, and MDTA/MDTU education with Gappuci community gatherings, Al-Qur'an Munaqosah, and FASI XIII excellence."}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link
                href="/programs"
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-500 px-7 py-3.5 text-sm font-bold text-slate-950 shadow-xl shadow-emerald-500/25 hover:brightness-110 transition"
              >
                <span>{locale === "id" ? "Jelajahi Program" : "Explore Programs"}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/events"
                className="inline-flex items-center gap-2 rounded-2xl border border-amber-400/35 bg-emerald-950/60 px-7 py-3.5 text-sm font-semibold text-amber-200 hover:bg-emerald-900/60 hover:border-amber-300/60 backdrop-blur-md transition"
              >
                <Calendar className="h-4 w-4 text-amber-300" />
                <span>{locale === "id" ? "Arsip 2023–2026 & Galeri" : "2023–2026 Archive & Gallery"}</span>
              </Link>
            </div>
          </motion.div>

          {/* Aggregate Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2 }}
            className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {SCHOOL_INFO.stats.map((stat) => (
              <div
                key={stat.value + stat.sub}
                className="glass-card glass-card-hover rounded-2xl p-5 text-center"
              >
                <div className="text-2xl sm:text-3xl font-extrabold gold-gradient-text font-mono">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm font-semibold text-white">{t(stat.label)}</div>
                <div className="mt-0.5 text-xs font-mono text-emerald-300/80">{stat.sub}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ==================== INFINITE LOOPING TICKER ==================== */}
      <div className="relative border-y border-amber-400/20 bg-emerald-950/40 py-3.5 overflow-hidden">
        <div className="flex w-max gap-8 animate-marquee-left">
          {[...MARQUEE_TOKENS, ...MARQUEE_TOKENS, ...MARQUEE_TOKENS].map((token, i) => (
            <div key={i} className="flex items-center gap-3 text-xs font-mono tracking-widest text-amber-200/90">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>{token}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ==================== LOOPING HADITH & QUOTES ==================== */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-24">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
              {locale === "id" ? "01 // Cahaya Wahyu & Hadits" : "01 // Qur'an & Hadith Light"}
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white">
              {locale === "id" ? "Untaian Hadits & Hikmah Islami" : "Looping Hadith & Islamic Wisdom"}
            </h2>
          </div>
          <Link
            href="/quotes"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300 hover:text-amber-200 transition"
          >
            <span>{locale === "id" ? "Lihat Semua Hadits" : "View All Quotes"}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <LoopingHadithDeck />
      </section>

      {/* ==================== BENTO PROGRAMS GRID ==================== */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-24">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
              {locale === "id" ? "02 // Jenjang & Pembinaan" : "02 // Academic Pathways"}
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white">
              {locale === "id" ? "Program Pendidikan Terpadu" : "Integrated Islamic Programs"}
            </h2>
          </div>
          <Link
            href="/programs"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300 hover:text-amber-200 transition"
          >
            <span>{locale === "id" ? "Detail Kurikulum & FASI" : "Curriculum & FASI Details"}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROGRAMS.map((prog) => (
            <motion.div
              key={prog.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-mono text-emerald-400">{prog.code}</span>
                  <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-[11px] font-mono text-amber-200">
                    {t(prog.badge)}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">{t(prog.title)}</h3>
                <p className="mt-1 text-sm font-medium text-emerald-300">{t(prog.subtitle)}</p>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">{t(prog.description)}</p>

                <ul className="mt-5 space-y-2">
                  {prog.highlights[locale].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
                <span>
                  {locale === "id" ? "Usia" : "Age"}: {prog.ageRange}
                </span>
                <Link href="/programs" className="text-amber-300 hover:underline">
                  {locale === "id" ? "Selengkapnya →" : "Learn more →"}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ==================== 2023–2026 TIMELINE ==================== */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-24">
        <div className="mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
            {locale === "id" ? "03 // Jejak Langkah 2023–2027" : "03 // 2023–2027 Milestones"}
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white">
            {locale === "id"
              ? "Dari Imtihan 2023 hingga Road to FASI XIII"
              : "From Imtihan 2023 to Road to FASI XIII"}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {TIMELINE_EVENTS.map((ev) => (
            <motion.div
              key={ev.year}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              className="glass-card glass-card-hover rounded-3xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-2xl font-extrabold font-mono gold-gradient-text">
                    {ev.year}
                  </span>
                  <span className="rounded-lg bg-emerald-500/15 border border-emerald-400/25 px-2.5 py-0.5 text-[10px] font-mono text-emerald-300">
                    {t(ev.category)}
                  </span>
                </div>
                {ev.hijri && (
                  <div className="text-[11px] font-mono text-amber-300/80 mb-2">{ev.hijri}</div>
                )}
                <h3 className="text-lg font-bold text-white leading-snug">{t(ev.title)}</h3>
                <p className="mt-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {t(ev.summary)}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap gap-1.5">
                {ev.highlights[locale].map((h) => (
                  <span
                    key={h}
                    className="rounded-md bg-white/5 px-2 py-1 text-[11px] text-slate-300"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ==================== AVIF/WEBP LOOPING GALLERY ==================== */}
      <section className="pt-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
              {locale === "id" ? "04 // Dokumentasi Nyata (AVIF & WebP)" : "04 // Real Event Gallery (AVIF & WebP)"}
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white">
              {locale === "id" ? "Momen Kebersamaan Santri" : "Captured Moments of Joy & Faith"}
            </h2>
          </div>
          <Link
            href="/events"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300 hover:text-amber-200 transition"
          >
            <span>{locale === "id" ? "Buka Galeri Lengkap" : "Open Full Gallery"}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <PhotoMarquee />
      </section>

      {/* ==================== ENROLLMENT / PENDAFTARAN CTA ==================== */}
      <section id="daftar" className="mx-auto max-w-6xl px-4 sm:px-6 pt-24">
        <div className="relative glass-card rounded-3xl p-8 sm:p-12 overflow-hidden">
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-amber-400/15 blur-3xl" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2 space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-xs font-mono text-amber-200">
                <GraduationCap className="h-3.5 w-3.5" />
                {locale === "id" ? "Penerimaan Santri Baru TA 2026/2027" : "New Student Admissions AY 2026/2027"}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                {locale === "id"
                  ? "Daftarkan Putra-Putri Anda di Al-Hidayah Ciaren"
                  : "Enroll Your Child at Al-Hidayah Ciaren"}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                {locale === "id"
                  ? "Terbuka untuk jenjang PAUD, TKQ, TPQ (Kelas A & B), serta MDTA/MDTU. Silakan kunjungi langsung sekretariat madrasah bersama pengurus DKM & Ustadz/Ustadzah di Kp. Ciaren."
                  : "Open for PAUD, TKQ, TPQ (Classes A & B), and MDTA/MDTU. Visit our madrasah secretariat directly with the DKM committee and teachers in Kp. Ciaren."}
              </p>
              <div className="flex flex-wrap gap-4 pt-2 text-xs sm:text-sm text-emerald-300">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-amber-300" />
                  Kp. Ciaren, Kec. Ciawi, Kab. Tasikmalaya
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-amber-300" />
                  Komite Madrasah · DKM · Pengajian Gappuci
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <Link
                href="/programs"
                className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-500 px-6 py-4 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 hover:brightness-105 transition"
              >
                <BookOpen className="h-4 w-4" />
                <span>{locale === "id" ? "Lihat Kurikulum & Syarat" : "View Curriculum & Info"}</span>
              </Link>
              <Link
                href="/quotes"
                className="flex items-center justify-center gap-2 rounded-2xl border border-emerald-400/30 bg-emerald-950/70 px-6 py-4 text-sm font-semibold text-emerald-200 hover:bg-emerald-900/70 transition"
              >
                <Compass className="h-4 w-4 text-amber-300" />
                <span>{locale === "id" ? "Mutiara Hadits Santri" : "Student Hadith Guide"}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
