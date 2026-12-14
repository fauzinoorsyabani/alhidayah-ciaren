"use client";

import React, { useState } from "react";
import { Calendar, Filter, X, ZoomIn } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { GALLERY_PHOTOS, TIMELINE_EVENTS, type GalleryPhoto } from "@/data/schoolData";
import { OptimizedPicture } from "@/components/OptimizedPicture";

export default function EventsPage() {
  const { locale, t } = useLanguage();
  const [filter, setFilter] = useState<"all" | "imtihan-2023" | "maulid-2024">("all");
  const [selected, setSelected] = useState<GalleryPhoto | null>(null);

  const filteredPhotos =
    filter === "all"
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === filter);

  return (
    <div className="pt-32 pb-16 px-4 sm:px-6 mx-auto max-w-6xl space-y-16">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-mono text-emerald-300">
          <Calendar className="h-3.5 w-3.5 text-amber-300" />
          {locale === "id" ? "ARSIP 2023–2026 & GAPPUCI" : "2023–2026 ARCHIVE & GAPPUCI"}
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
          {locale === "id" ? "Jejak Acara & " : "Events Legacy & "}
          <span className="gold-gradient-text">
            {locale === "id" ? "Galeri Dokumentasi" : "Photo Gallery"}
          </span>
        </h1>
        <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
          {locale === "id"
            ? "Seluruh foto disajikan dalam format AVIF dan WebP untuk pemuatan instan: mulai dari Imtihan 2023, Maulid Nabi SAW & Pentas Seni 2024, Perpisahan Kelas 6 2025, hingga Pengajian Gappuci."
            : "Every photo is served in AVIF and WebP for zero-latency loading: spanning Imtihan 2023, Maulid Nabi SAW & Arts Festival 2024, Grade 6 Farewell 2025, and Pengajian Gappuci."}
        </p>
      </div>

      {/* Timeline Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {TIMELINE_EVENTS.map((ev) => (
          <div key={ev.year} className="glass-card glass-card-hover rounded-3xl p-7 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-extrabold font-mono gold-gradient-text">{ev.year}</span>
              <span className="rounded-lg bg-emerald-500/15 border border-emerald-400/25 px-3 py-1 text-xs font-mono text-emerald-300">
                {t(ev.category)}
              </span>
            </div>
            {ev.hijri && <p className="text-xs font-mono text-amber-300/80">{ev.hijri}</p>}
            <h2 className="text-xl font-bold text-white">{t(ev.title)}</h2>
            <p className="text-sm text-slate-300 leading-relaxed">{t(ev.summary)}</p>
            <div className="pt-2 flex flex-wrap gap-2">
              {ev.highlights[locale].map((h) => (
                <span key={h} className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-slate-200">
                  {h}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Filterable Gallery */}
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
            <Filter className="h-5 w-5 text-amber-300" />
            <span>{locale === "id" ? "Galeri Foto (AVIF / WebP)" : "Photo Gallery (AVIF / WebP)"}</span>
          </h2>

          <div className="flex flex-wrap gap-2">
            {[
              { key: "all", label: { id: "Semua (15)", en: "All (15)" } },
              { key: "imtihan-2023", label: { id: "Imtihan 2023 (3)", en: "Imtihan 2023 (3)" } },
              { key: "maulid-2024", label: { id: "Maulid & Pentas 2024 (12)", en: "Maulid 2024 (12)" } },
            ].map((btn) => (
              <button
                key={btn.key}
                onClick={() => setFilter(btn.key as typeof filter)}
                className={`rounded-xl px-4 py-2 text-xs font-mono transition cursor-pointer ${
                  filter === btn.key
                    ? "bg-emerald-500 text-slate-950 font-bold"
                    : "border border-white/15 bg-white/5 text-slate-300 hover:border-amber-400/40"
                }`}
              >
                {t(btn.label)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPhotos.map((photo) => (
            <button
              key={photo.id}
              onClick={() => setSelected(photo)}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-amber-400/20 bg-emerald-950/40 text-left cursor-pointer"
            >
              <OptimizedPicture
                avif={photo.avif}
                webp={photo.webp}
                alt={t(photo.caption)}
                width={photo.width}
                height={photo.height}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
              <div className="absolute bottom-3.5 left-3.5 right-3.5">
                <span className="inline-block rounded-md bg-emerald-500/25 border border-emerald-400/30 px-2 py-0.5 text-[10px] font-mono text-emerald-200 mb-1">
                  {photo.eventDate}
                </span>
                <p className="text-sm font-medium text-white line-clamp-2">{t(photo.caption)}</p>
              </div>
              <div className="absolute top-3 right-3 rounded-full bg-black/60 p-2 text-amber-300 opacity-0 group-hover:opacity-100 transition">
                <ZoomIn className="h-4 w-4" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full glass-card rounded-3xl overflow-hidden p-3 sm:p-4"
          >
            <button
              onClick={() => setSelected(null)}
              aria-label="Close modal"
              className="absolute top-5 right-5 z-10 rounded-full bg-black/70 border border-white/20 p-2 text-white hover:text-amber-300 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="max-h-[75vh] overflow-hidden rounded-2xl bg-black">
              <OptimizedPicture
                avif={selected.avif}
                webp={selected.webp}
                alt={t(selected.caption)}
                width={selected.width}
                height={selected.height}
                priority
                className="max-h-[75vh] w-full object-contain mx-auto"
              />
            </div>
            <div className="mt-3 px-2 flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm sm:text-base font-medium text-white">{t(selected.caption)}</p>
              <span className="text-xs font-mono text-amber-300">{selected.eventDate}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
