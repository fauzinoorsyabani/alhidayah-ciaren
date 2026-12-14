"use client";

import React, { useState } from "react";
import { X, ZoomIn } from "lucide-react";
import { GALLERY_PHOTOS, type GalleryPhoto } from "@/data/schoolData";
import { OptimizedPicture } from "./OptimizedPicture";
import { useLanguage } from "@/context/LanguageContext";

export function PhotoMarquee() {
  const { t } = useLanguage();
  const [selected, setSelected] = useState<GalleryPhoto | null>(null);

  const rowOne = GALLERY_PHOTOS.slice(0, 8);
  const rowTwo = GALLERY_PHOTOS.slice(7);

  return (
    <div className="relative space-y-6">
      {/* Edge Fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 z-10 bg-gradient-to-r from-[#030906] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 z-10 bg-gradient-to-l from-[#030906] to-transparent" />

      {/* Row 1 - Left Loop */}
      <div className="overflow-hidden">
        <div className="flex w-max gap-4 animate-marquee-left">
          {[...rowOne, ...rowOne].map((photo, idx) => (
            <button
              key={`r1-${photo.id}-${idx}`}
              onClick={() => setSelected(photo)}
              className="group relative h-56 w-72 sm:h-64 sm:w-80 shrink-0 overflow-hidden rounded-2xl border border-amber-400/20 bg-emerald-950/40 cursor-pointer"
            >
              <OptimizedPicture
                avif={photo.avif}
                webp={photo.webp}
                alt={t(photo.caption)}
                width={photo.width}
                height={photo.height}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition" />
              <div className="absolute bottom-3 left-3 right-3 text-left">
                <span className="inline-block rounded-md bg-emerald-500/20 border border-emerald-400/30 px-2 py-0.5 text-[10px] font-mono text-emerald-300 mb-1">
                  {photo.eventDate}
                </span>
                <p className="text-xs font-medium text-white line-clamp-2">{t(photo.caption)}</p>
              </div>
              <div className="absolute top-3 right-3 rounded-full bg-black/50 p-1.5 text-amber-300 opacity-0 group-hover:opacity-100 transition">
                <ZoomIn className="h-4 w-4" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Row 2 - Right Loop */}
      <div className="overflow-hidden">
        <div className="flex w-max gap-4 animate-marquee-right">
          {[...rowTwo, ...rowTwo].map((photo, idx) => (
            <button
              key={`r2-${photo.id}-${idx}`}
              onClick={() => setSelected(photo)}
              className="group relative h-56 w-60 sm:h-64 sm:w-64 shrink-0 overflow-hidden rounded-2xl border border-emerald-400/20 bg-emerald-950/40 cursor-pointer"
            >
              <OptimizedPicture
                avif={photo.avif}
                webp={photo.webp}
                alt={t(photo.caption)}
                width={photo.width}
                height={photo.height}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition" />
              <div className="absolute bottom-3 left-3 right-3 text-left">
                <span className="inline-block rounded-md bg-amber-500/20 border border-amber-400/30 px-2 py-0.5 text-[10px] font-mono text-amber-200 mb-1">
                  {photo.eventDate}
                </span>
                <p className="text-xs font-medium text-white line-clamp-2">{t(photo.caption)}</p>
              </div>
              <div className="absolute top-3 right-3 rounded-full bg-black/50 p-1.5 text-amber-300 opacity-0 group-hover:opacity-100 transition">
                <ZoomIn className="h-4 w-4" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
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
