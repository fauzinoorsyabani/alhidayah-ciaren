"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { HADITH_QUOTES } from "@/data/schoolData";
import { useLanguage } from "@/context/LanguageContext";

export function LoopingHadithDeck() {
  const { locale, t } = useLanguage();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HADITH_QUOTES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused]);

  const current = HADITH_QUOTES[index];

  const prev = () => setIndex((i) => (i - 1 + HADITH_QUOTES.length) % HADITH_QUOTES.length);
  const next = () => setIndex((i) => (i + 1) % HADITH_QUOTES.length);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative glass-card rounded-3xl p-6 sm:p-10 overflow-hidden"
    >
      {/* Subtle corner glow */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl" />

      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-mono text-emerald-300">
          <BookOpen className="h-3.5 w-3.5 text-amber-300" />
          <span>{t(current.category)}</span>
          <span className="text-slate-500">•</span>
          <span className="text-amber-300">{current.source}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Resume loop" : "Pause loop"}
            className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 hover:text-amber-300 hover:border-amber-400/30 transition cursor-pointer"
          >
            {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </button>
          <button
            onClick={prev}
            aria-label="Previous quote"
            className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 hover:text-white hover:border-emerald-400/40 transition cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={next}
            aria-label="Next quote"
            className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 hover:text-white hover:border-emerald-400/40 transition cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-5"
        >
          <p
            dir="rtl"
            lang="ar"
            className="font-arabic text-2xl sm:text-4xl leading-[1.9] text-right gold-gradient-text"
          >
            {current.arabic}
          </p>

          <p className="text-xs sm:text-sm font-mono italic text-emerald-300/85">
            {current.transliteration}
          </p>

          <blockquote className="text-lg sm:text-2xl font-semibold text-white leading-relaxed">
            “{t(current.translation)}”
          </blockquote>

          <p className="text-sm text-slate-300/90 border-l-2 border-amber-400/50 pl-4">
            {t(current.reflection)}
          </p>
        </motion.div>
      </AnimatePresence>

      {/* Loop Indicators */}
      <div className="mt-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {HADITH_QUOTES.map((q, i) => (
            <button
              key={q.id}
              onClick={() => setIndex(i)}
              aria-label={`Quote ${i + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                i === index
                  ? "w-8 bg-gradient-to-r from-amber-300 to-emerald-400"
                  : "w-2 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
        <span className="text-xs font-mono text-slate-400">
          {String(index + 1).padStart(2, "0")} / {String(HADITH_QUOTES.length).padStart(2, "0")} ·{" "}
          {paused
            ? locale === "id"
              ? "Dijeda"
              : "Paused"
            : locale === "id"
            ? "Loop Otomatis"
            : "Auto-Looping"}
        </span>
      </div>
    </div>
  );
}
