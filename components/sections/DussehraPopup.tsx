"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

const dismissedKey = "khushi-centre-dussehra-popup-dismissed";

export default function DussehraPopup() {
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
        aria-label="Dussehra wishes from Khushi Centre"
        aria-modal="true"
        className="relative w-full max-w-[min(92vw,680px)] overflow-hidden rounded-2xl bg-white shadow-2xl"
        role="dialog"
      >
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close Dussehra greeting"
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-2xl leading-none text-gray-800 shadow-lg transition hover:bg-white"
        >
          &times;
        </button>
        <div className="relative isolate max-h-[85vh] overflow-y-auto bg-[#fff8eb] p-3 text-center sm:p-5">
          <div className="pointer-events-none absolute inset-3 rounded-xl border border-amber-600/40 sm:inset-5" />
          <div className="relative flex min-h-[min(84vh,640px)] flex-col items-center justify-between overflow-hidden rounded-lg bg-[radial-gradient(ellipse_at_top,_#fffef8_0%,_#ffedcf_48%,_#f9c8a4_100%)] px-6 py-8 sm:px-12 sm:py-10">
            <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-24 h-56 w-56 rounded-full bg-amber-300/35 blur-3xl" />
            <div aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-20 h-64 w-64 rounded-full bg-rose-300/30 blur-3xl" />

            <Image
              src="/images/logo.png"
              alt="Khushi Centre for Rehabilitation & Research"
              width={946}
              height={301}
              priority
              sizes="(max-width: 680px) 65vw, 360px"
              className="relative h-auto w-[min(72%,360px)] object-contain mix-blend-multiply"
            />

            <div className="relative my-4 flex w-full flex-1 flex-col items-center justify-center">
              <svg
                aria-hidden="true"
                viewBox="0 0 320 130"
                className="mb-2 h-auto w-56 max-w-[70%] sm:w-64"
                fill="none"
              >
                <path d="M32 111h256" stroke="#9A3412" strokeWidth="3" strokeLinecap="round" />
                <path d="M48 111V67c0-8 7-14 15-14s15 6 15 14v44M242 111V67c0-8 7-14 15-14s15 6 15 14v44" stroke="#C2410C" strokeWidth="5" strokeLinecap="round" />
                <path d="M45 57c0-8 8-14 18-14s18 6 18 14M239 57c0-8 8-14 18-14s18 6 18 14" stroke="#C2410C" strokeWidth="4" />
                <path d="M105 110V42m0 20L87 50m18 23 18-12m-18 28L88 78m17 17 17-13m-17 28-18-15m18 0 17 15" stroke="#9A3412" strokeWidth="4" strokeLinecap="round" />
                <path d="M214 110V42m0 20-18-12m18 23 18-12m-18 28-18-11m18 17 18-13m-18 28-18-14m18-1 18 15" stroke="#9A3412" strokeWidth="4" strokeLinecap="round" />
                <circle cx="105" cy="31" r="11" fill="#FDBA74" stroke="#9A3412" strokeWidth="3" />
                <circle cx="214" cy="31" r="11" fill="#FDBA74" stroke="#9A3412" strokeWidth="3" />
                <path d="M151 112V38m0 21-17-13m17 25 17-13m-17 26-17-12m17 27 17-13m-17 18-17-12m17 0 17 12" stroke="#7C2D12" strokeWidth="5" strokeLinecap="round" />
                <circle cx="151" cy="26" r="13" fill="#FB923C" stroke="#7C2D12" strokeWidth="3" />
                <path d="M139 25h24m-22-5h20m-20 10h20" stroke="#7C2D12" strokeWidth="2" strokeLinecap="round" />
                <path d="M133 41h36" stroke="#7C2D12" strokeWidth="3" strokeLinecap="round" />
                <path d="M33 108c-7-8-10-17-9-26m263 26c7-8 10-17 9-26" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
                <path d="M20 77c8 1 12 5 14 12-8-1-12-5-14-12Zm280 0c-8 1-12 5-14 12 8-1 12-5 14-12Z" fill="#16A34A" />
              </svg>

              <p className="text-[0.65rem] font-bold uppercase tracking-[0.32em] text-orange-900 sm:text-xs">
                Khushi Centre wishes you
              </p>
              <h2 className="mt-2 bg-gradient-to-b from-orange-700 via-red-700 to-rose-800 bg-clip-text text-4xl font-black leading-none tracking-tight text-transparent sm:text-6xl">
                Happy Dussehra
              </h2>
              <p className="mt-2 text-lg font-semibold tracking-[0.18em] text-amber-900 sm:text-xl">
                शुभ विजयादशमी
              </p>
              <div aria-hidden="true" className="my-4 h-px w-28 bg-gradient-to-r from-transparent via-orange-700 to-transparent" />
              <p className="max-w-md text-sm leading-relaxed text-stone-700 sm:text-base">
                May the triumph of good over evil fill your life with joy, courage, peace and prosperity.
              </p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.22em] text-rose-800 sm:text-sm">
                Shubh Vijayadashami
              </p>
            </div>

            <div className="relative flex w-full items-center justify-center gap-3 text-amber-700" aria-hidden="true">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-amber-600/70" />
              <svg viewBox="0 0 42 30" className="h-7 w-10" fill="none">
                <path d="M4 19h34c-2 7-8 9-17 9S6 26 4 19Z" fill="#C2410C" />
                <path d="M21 2c-5 6-4 10 0 14 4-4 5-8 0-14Z" fill="#F59E0B" />
                <path d="M21 8c-2 4-2 6 0 8 2-2 2-4 0-8Z" fill="#FDE68A" />
                <path d="M1 19h40" stroke="#7C2D12" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-amber-600/70" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
