"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { Campaign } from "@/data/campaigns";
import { cancerMuktBharatGalleryImages } from "@/data/cancer-mukt-bharat";

export default function CampaignBanner({
  campaign,
  variant = "default",
}: {
  campaign: Campaign;
  variant?: "default" | "video-banner";
}) {
  const [isVisible, setIsVisible] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const eventImages = cancerMuktBharatGalleryImages.slice(0, 6);
  const isVideoBanner = variant === "video-banner";

  useEffect(() => {
    if (eventImages.length < 2) return;
    const timer = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % eventImages.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [eventImages.length]);

  if (!isVisible) {
    return null;
  }

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-rose-50 via-white to-emerald-50">
      <div className="mx-auto grid max-w-7xl gap-4 px-3 py-4 sm:px-6 sm:py-6 lg:grid-cols-[1.65fr_0.85fr] lg:gap-6 lg:px-8">
        <div
          className={`relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl shadow-rose-950/10 sm:aspect-[16/8] lg:aspect-[8/3] ${
            isVideoBanner ? "bg-black" : "bg-white"
          }`}
        >
          {isVideoBanner ? (
            <video
              aria-label="Introduction to Khushi Centre for Rehabilitation and Research"
              autoPlay
              muted
              playsInline
              controls
              preload="metadata"
              className="absolute inset-0 h-full w-full object-contain"
            >
              <source
                src="https://res.cloudinary.com/cmqbtzgw/video/upload/v1796017680/WhatsApp_Video_2026-11-12_at_9.52.00_AM_1.mp4"
                type="video/mp4"
              />
              Your browser does not support HTML video.
            </video>
          ) : (
            <Image
              src={
                campaign.slug === "cancer-mukt-bharat-abhiyan"
                  ? "/images/cancer-mukt-bharat-banner.png"
                  : campaign.image
              }
              alt={`${campaign.title} event banner`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-contain"
            />
          )}
        </div>

        <div
          className="group relative min-h-64 overflow-hidden rounded-2xl bg-emerald-950 shadow-xl shadow-emerald-950/15 sm:min-h-80 lg:min-h-0 lg:h-full"
        >
          {eventImages.map((image, index) => (
            <div
              key={image.src}
              aria-hidden={index !== activeImage}
              className={`absolute inset-0 transition-all duration-1000 ${
                index === activeImage
                  ? "scale-100 opacity-100"
                  : "pointer-events-none scale-105 opacity-0"
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 34vw"
                className="object-cover transition-transform duration-[5000ms] group-hover:scale-105"
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/10" />

          <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/25 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md sm:left-5 sm:top-5">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-300" />
            EVENT MOMENTS
          </div>

          <Link
            href="/gallery/cancer-mukt-bharat"
            className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white sm:p-5"
          >
            <span>
              <span className="block text-xs font-medium uppercase tracking-[0.16em] text-emerald-200">
                Cancer Mukt Bharat Abhiyan
              </span>
              <span className="mt-1 block text-xl font-bold sm:text-2xl">
                Moments that matter
              </span>
              <span className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-white/90">
                Explore event gallery <Images aria-hidden="true" className="h-4 w-4" />
              </span>
            </span>
          </Link>

          {eventImages.length > 1 && (
            <div className="absolute right-3 top-1/2 z-10 flex -translate-y-1/2 flex-row gap-2 sm:right-4">
              <button
                type="button"
                onClick={() =>
                  setActiveImage(
                    (current) => (current - 1 + eventImages.length) % eventImages.length
                  )
                }
                aria-label="Previous event photo"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur transition hover:bg-white hover:text-emerald-950"
              >
                <ChevronLeft aria-hidden="true" className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveImage((current) => (current + 1) % eventImages.length)
                }
                aria-label="Next event photo"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur transition hover:bg-white hover:text-emerald-950"
              >
                <ChevronRight aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
          )}

          {eventImages.length > 1 && (
            <div className="absolute bottom-5 right-16 z-10 flex gap-1.5 sm:bottom-6 sm:right-20">
              {eventImages.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`Show event photo ${index + 1}`}
                  aria-current={index === activeImage}
                  className={`h-1.5 rounded-full transition-all ${
                    index === activeImage ? "w-6 bg-white" : "w-2 bg-white/60"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={() => setIsVisible(false)}
        aria-label="Close campaign banner"
        title="Close banner"
        className="absolute right-5 top-5 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/50 bg-white/90 text-gray-800 shadow-lg transition hover:bg-white hover:text-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700 lg:right-8 lg:top-8"
      >
        <X aria-hidden="true" className="h-5 w-5" />
      </button>
    </section>
  );
}
