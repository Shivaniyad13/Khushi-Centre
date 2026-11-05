"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

const dismissedKey = "khushi-centre-poster-popup-dismissed";

export default function PosterPopup() {
  const [open, setOpen] = useState(false);

  const dismiss = useCallback(() => {
    sessionStorage.setItem(dismissedKey, "true");
    setOpen(false);
  }, []);

  useEffect(() => {
    if (sessionStorage.getItem(dismissedKey) === "true") return;
    const timeout = window.setTimeout(() => setOpen(true), 700);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [dismiss, open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
      role="presentation"
    >
      <section
        aria-label="Khushi Centre poster"
        aria-modal="true"
        className="relative max-h-[90vh] w-full max-w-[min(92vw,700px)] overflow-hidden rounded-2xl bg-white shadow-2xl"
        role="dialog"
      >
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close poster"
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-2xl leading-none text-gray-800 shadow-lg transition hover:bg-white"
        >
          &times;
        </button>
        <div className="relative aspect-[3/2] w-full">
          <Image
            src="/images/dhanteras-diwali-poster.png"
            alt="Khushi Centre wishes you and your family a blessed Dhanteras and Diwali"
            fill
            priority
            sizes="(max-width: 700px) 92vw, 700px"
            className="object-contain"
          />
        </div>
      </section>
    </div>
  );
}
