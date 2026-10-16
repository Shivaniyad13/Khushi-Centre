"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

const dismissedKey = "khushi-centre-navratri-popup-dismissed";

export default function NavratriPopup() {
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
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
      role="presentation"
    >
      <section
        aria-label="Navratri wishes from Khushi Centre"
        aria-modal="true"
        className="relative w-full max-w-[min(92vw,680px)] overflow-hidden rounded-2xl bg-white shadow-2xl"
        role="dialog"
      >
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close Navratri greeting"
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-2xl leading-none text-gray-800 shadow-lg transition hover:bg-white"
        >
          &times;
        </button>
        <Image
          src="/slider/Happy%20Navratri%20with%20Maa%20Durga.png"
          alt="Khushi Centre wishes you a Happy Navratri. May Maa Durga bless you with strength, positivity, good health and happiness."
          width={1248}
          height={1248}
          priority
          sizes="(max-width: 680px) 92vw, 680px"
          className="block h-auto max-h-[85vh] w-full object-contain"
        />
      </section>
    </div>
  );
}
