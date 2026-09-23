"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Slide = { src: string; alt: string };

export default function HeroSliderClient({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i + 1) % slides.length),
      4000
    );
    return () => clearInterval(id);
  }, [slides.length]);

  return (
    <div className="relative w-full">
      {/* Stack all slides, only active one is relative (defines height), rest absolute */}
      {slides.map((slide, i) => (
        <div
          key={slide.src}
          className={
            i === index
              ? "relative block w-full transition-opacity duration-700 ease-in-out opacity-100"
              : "absolute inset-0 w-full transition-opacity duration-700 ease-in-out opacity-0 pointer-events-none"
          }
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            width={1920}
            height={800}
            priority={i === 0}
            sizes="100vw"
            // ✅ No fill, no object-cover → image apni natural ratio me poori dikhegi
            className="h-auto w-full"
          />
        </div>
      ))}

      {/* dots */}
      <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2 w-2 rounded-full transition ${
              i === index ? "bg-white" : "bg-white/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}