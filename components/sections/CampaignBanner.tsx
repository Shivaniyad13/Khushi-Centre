"use client";

import Image from "next/image";
import { useState } from "react";
import { X } from "lucide-react";
import type { Campaign } from "@/data/campaigns";

export default function CampaignBanner({ campaign }: { campaign: Campaign }) {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) {
    return null;
  }

  return (
    <section className="relative aspect-[8/3] w-full overflow-hidden bg-rose-50">
      <Image
        src={campaign.image}
        alt={`${campaign.title} event banner`}
        fill
        priority
        sizes="100vw"
        className="object-contain"
      />
      <button
        type="button"
        onClick={() => setIsVisible(false)}
        aria-label="Close campaign banner"
        title="Close banner"
        className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-gray-800 shadow-lg transition hover:bg-white hover:text-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700 sm:right-5 sm:top-5"
      >
        <X aria-hidden="true" className="h-5 w-5" />
      </button>
    </section>
  );
}
