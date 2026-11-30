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
    <div className="relative aspect-[16/9] w-full overflow-hidden bg-brand-dark sm:aspect-[16/7] lg:aspect-[16/6]">
      {slides.map((slide, i) => (
        <div
          key={slide.src}
          className={
            i === index
              ? "absolute inset-0 transition-opacity duration-700 ease-in-out opacity-100"
              : "absolute inset-0 transition-opacity duration-700 ease-in-out opacity-0 pointer-events-none"
          }
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            priority={i === 0}
            unoptimized
            sizes="100vw"
            className="object-contain object-center"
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