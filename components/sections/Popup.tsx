"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

const dismissedKey = "khushi-centre-new-year-2027-popup-dismissed";
const popupImage = "/images/Khushi Centre New Year 2027 Celebration.png";

export default function Popup() {
  const [open, setOpen] = useState(false);
  const [imageSize, setImageSize] = useState<{
    width: number;
    height: number;
  } | null>(null);

  const dismiss = useCallback(() => {
    sessionStorage.setItem(dismissedKey, "true");
    setOpen(false);
  }, []);

  useEffect(() => {
    if (sessionStorage.getItem(dismissedKey) === "true") return;
    const image = new window.Image();
    let timeout: number | undefined;

    image.onload = () => {
      setImageSize({ width: image.naturalWidth, height: image.naturalHeight });
      timeout = window.setTimeout(() => setOpen(true), 700);
    };
    image.src = popupImage;

    return () => {
      image.onload = null;
      image.onerror = null;
      if (timeout !== undefined) window.clearTimeout(timeout);
    };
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
        aria-label="Khushi Centre popup"
        aria-modal="true"
        className="relative max-h-[90vh] w-fit max-w-[92vw] overflow-hidden rounded-2xl bg-white shadow-2xl"
        role="dialog"
      >
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close popup"
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-2xl leading-none text-gray-800 shadow-lg transition hover:bg-white"
        >
          &times;
        </button>
        {imageSize && (
          <Image
            src={popupImage}
            alt="Khushi Centre New Year 2027 Celebration"
            width={imageSize.width}
            height={imageSize.height}
            priority
            sizes="92vw"
            onError={() => setOpen(false)}
            className="block h-auto max-h-[85vh] w-auto max-w-[92vw] object-contain"
          />
        )}
      </section>
    </div>
  );
}
