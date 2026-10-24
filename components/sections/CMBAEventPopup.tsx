"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { campaigns } from "@/data/campaigns";

const dismissedKey = "khushi-centre-cmba-event-dismissed";
const campaign = campaigns.find(
  ({ slug }) => slug === "cancer-mukt-bharat-abhiyan",
);

export default function CMBAEventPopup() {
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

  if (!campaign) {
    throw new Error("CMBA event campaign configuration is missing.");
  }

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
        aria-label={`${campaign.title} event details`}
        aria-modal="true"
        className="relative max-h-[90vh] w-full max-w-[min(94vw,900px)] overflow-y-auto rounded-2xl bg-white shadow-2xl"
        role="dialog"
      >
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close event details"
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-2xl leading-none text-gray-800 shadow-lg transition hover:bg-white"
        >
          &times;
        </button>
        <div className="relative aspect-[8/3] w-full bg-rose-50">
          <Image
            src={campaign.image}
            alt={`${campaign.title} event banner. Saturday, ${campaign.year}, 2:30 PM to 5:30 PM at the University of Delhi.`}
            fill
            priority
            sizes="(max-width: 900px) 94vw, 900px"
            className="object-contain"
          />
        </div>
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-rose-700">
            Upcoming CMBA Event
          </p>
          <h2 className="mt-2 text-xl font-bold leading-tight text-gray-900 sm:text-2xl">
            {campaign.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
            {campaign.description}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            {campaign.registrationLink && (
              <a
                href={campaign.registrationLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-rose-600 px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-rose-700"
              >
                Register Now
              </a>
            )}
            <Link
              href={`/campaign/${campaign.slug}`}
              onClick={dismiss}
              className="inline-flex items-center justify-center rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-800 transition hover:border-rose-500 hover:text-rose-700"
            >
              Event Details
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
