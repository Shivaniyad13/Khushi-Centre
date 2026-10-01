"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { GalleryImage } from "@/types/gallery";

export default function LatestGallery() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [active, setActive] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const getApiUrl = (): string =>
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const baseUrl = getApiUrl();
        const res = await fetch(baseUrl + "/api/gallery", {
          cache: "no-store",
        });
        if (!res.ok) throw new Error("Failed to fetch gallery");
        const data: { images: GalleryImage[] } = await res.json();
        if (!cancelled) setImages(data.images ?? []);
      } catch (e) {
        console.error("Gallery fetch failed", e);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (images.length <= 1) return;
    timerRef.current = setInterval(() => {
      setActive((p) => (p + 1) % images.length);
    }, 4500);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [images.length]);

  const go = (i: number): void => {
    setActive((i + images.length) % images.length);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const resolveImageUrl = (rawUrl: string): string => {
    if (!rawUrl) return "";
    if (rawUrl.startsWith("http://") || rawUrl.startsWith("https://")) {
      return rawUrl;
    }
    const baseUrl = getApiUrl();
    return baseUrl + (rawUrl.startsWith("/") ? "" : "/") + rawUrl;
  };

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-emerald-50 via-green-50 to-teal-100 py-14 sm:py-20">
      {/* soft glow orbs */}
      <div className="pointer-events-none absolute -left-32 top-0 h-72 w-72 rounded-full bg-emerald-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-teal-300/30 blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-emerald-700 sm:text-xs">
            Latest 2026 Gallery
          </p>
          <h2 className="text-xl font-bold text-gray-900 sm:text-2xl lg:text-3xl">
            Moments of <span className="text-emerald-600">Impact</span>
          </h2>
          <p className="mt-2 text-xs text-gray-600 sm:text-sm">
            A glimpse into our recent work — captured on the ground, updated
            live from our team.
          </p>
        </div>

        {loading ? (
          <div className="flex h-[260px] items-center justify-center sm:h-[340px]">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-200 border-t-emerald-500 sm:h-10 sm:w-10" />
          </div>
        ) : images.length === 0 ? (
          <div className="flex h-52 flex-col items-center justify-center rounded-2xl border border-emerald-200 bg-white/70 text-center backdrop-blur-md">
            <svg
              className="mb-3 h-9 w-9 text-emerald-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <p className="text-sm font-medium text-gray-700">No images yet</p>
            <p className="mt-1 text-xs text-gray-500">
              Check back soon for latest activity photos.
            </p>
          </div>
        ) : (
          <>
            {/* Main slide */}
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-emerald-100 bg-emerald-950/5 shadow-xl shadow-emerald-900/5 sm:aspect-[16/9] sm:rounded-2xl">
              {images.map((img, i) => {
                const slideClass =
                  "absolute inset-0 transition-all duration-700 ease-out " +
                  (i === active
                    ? "opacity-100 scale-100 z-10"
                    : "opacity-0 scale-105 z-0");

                return (
                  <div key={img.id || i} className={slideClass}>
                    {/* Blurred backdrop to fill letterbox area */}
                    <Image
                      src={resolveImageUrl(img.url)}
                      alt=""
                      fill
                      unoptimized
                      aria-hidden
                      sizes="(max-width: 1024px) 100vw, 1000px"
                      className="scale-110 object-cover blur-2xl opacity-60"
                    />

                    {/* Actual image — contain so nothing is cropped */}
                    <Image
                      src={resolveImageUrl(img.url)}
                      alt={img.caption || "Gallery image " + (i + 1)}
                      fill
                      unoptimized
                      sizes="(max-width: 1024px) 100vw, 1000px"
                      className="relative z-10 object-contain"
                      priority={i === 0}
                    />

                    {/* Caption gradient */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />

                    {img.caption && (
                      <div className="absolute bottom-3 left-3 right-3 z-30 sm:bottom-4 sm:left-4 sm:right-4">
                        <p className="max-w-xl text-xs font-semibold text-white drop-shadow-lg sm:text-sm">
                          {img.caption}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}

              {images.length > 1 && (
                <>
                  <button
                    onClick={() => go(active - 1)}
                    aria-label="Previous"
                    className="absolute left-2 top-1/2 z-40 -translate-y-1/2 rounded-full border border-white/40 bg-white/30 p-1.5 text-emerald-800 backdrop-blur-md transition hover:bg-emerald-500 hover:text-white sm:left-3 sm:p-2"
                  >
                    <svg
                      className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="15 18 9 12 15 6" />
                    </svg>
                  </button>
                  <button
                    onClick={() => go(active + 1)}
                    aria-label="Next"
                    className="absolute right-2 top-1/2 z-40 -translate-y-1/2 rounded-full border border-white/40 bg-white/30 p-1.5 text-emerald-800 backdrop-blur-md transition hover:bg-emerald-500 hover:text-white sm:right-3 sm:p-2"
                  >
                    <svg
                      className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </button>
                </>
              )}

              <div className="absolute bottom-2.5 left-1/2 z-40 flex -translate-x-1/2 gap-1.5 sm:bottom-3">
                {images.map((_, i) => {
                  const dotClass =
                    "h-1 rounded-full transition-all duration-500 " +
                    (i === active
                      ? "w-5 bg-emerald-400 sm:w-6"
                      : "w-1 bg-white/70 hover:bg-white");
                  return (
                    <button
                      key={i}
                      onClick={() => go(i)}
                      aria-label={"Go to slide " + (i + 1)}
                      className={dotClass}
                    />
                  );
                })}
              </div>
            </div>

            {/* Thumbnail strip */}
            {images.length > 1 && (
              <div className="mt-3 flex justify-center gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mt-4 sm:gap-2.5">
                {images.map((img, i) => {
                  const thumbClass =
                    "relative h-11 w-16 shrink-0 overflow-hidden rounded-lg border-2 bg-emerald-50 transition-all duration-300 sm:h-12 sm:w-20 " +
                    (i === active
                      ? "border-emerald-500 scale-105 shadow-lg shadow-emerald-500/30"
                      : "border-white/60 opacity-70 hover:opacity-100");
                  return (
                    <button
                      key={img.id || i}
                      onClick={() => go(i)}
                      className={thumbClass}
                    >
                      <Image
                        src={resolveImageUrl(img.url)}
                        alt=""
                        fill
                        unoptimized
                        sizes="100px"
                        className="object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}