"use client";

import { MapPin } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

type Video = {
  id: string;
  youtubeId: string;
  title: string;
  description: string;
  year: number;
  location?: string;
  collection?: "voices-2025" | "cancer-2026";
};

// ============================================================
// All videos are defined here.
// ============================================================
const videos: Video[] = [
  {
    id: "sikkim-appeal-bhutia-2011",
    youtubeId: "j2kKet2cbkM",
    title: "Bhutia's Appeal — Sikkim Khushi Rehabilitation",
    description:
      "2011 — Ek appeal jo dil se nikli: Sikkim Khushi Rehabilitation Programme ko support karne ke liye.",
    year: 2011,
    location: "Sikkim",
  },
  {
    id: "sikkim-appeal-rajiv-tomar-2011",
    youtubeId: "c8evaX-16sY",
    title: "Rajiv Tomar's Appeal for Sikkim",
    description:
      "2011 — Hind Kesari Rajiv Tomar ki appeal — Sikkim ke rehabilitation kaam ke liye.",
    year: 2011,
    location: "Sikkim",
  },
  {
    id: "sikkim-appeal-sushil-kumar-2011",
    youtubeId: "en18sP6nlFc",
    title: "Sushil Kumar's Appeal for Sikkim",
    description:
      "2011 — World champion Sushil Kumar ki appeal — Sikkim Khushi Rehabilitation Programme ke liye.",
    year: 2011,
    location: "Sikkim",
  },
  {
    id: "joy-of-giving-2012",
    youtubeId: "IdN9IyvBCGk",
    title: "Joy of Giving Fortnight 2012",
    description:
      "2012 — Dene ki khushi, baantne ka sukoon. New Delhi me khushiyan baantin.",
    year: 2012,
    location: "New Delhi",
  },
  {
    id: "environmental-health-hazard-2012-a",
    youtubeId: "URyvjg_hoh8",
    title: "Environmental Health Hazard Awareness",
    description:
      "2012 — Migrant communities ke liye environmental health hazards par evidence-based awareness.",
    year: 2012,
    location: "Delhi",
  },
  {
    id: "environmental-health-hazard-2012-b",
    youtubeId: "Pa3PL_xRTog",
    title: "Environmental Health Hazard — Field Work",
    description:
      "2012 — North West & South Delhi me environmental health hazards se ladne ka participatory approach.",
    year: 2012,
    location: "Delhi",
  },
  {
    id: "buy-back-environment-2012",
    youtubeId: "f2PDI0qISBc",
    title: "Buy Back Environment",
    description:
      "2012 — 'Take my money and switch off the engine' — KCRR Environmental Health Unit ka campaign.",
    year: 2012,
    location: "Delhi NCR",
  },
  {
    id: "dr-vallabhbhai-kathiriya",
    youtubeId: "VkAHojPUKBs",
    title: "Dr. Vallabhbhai Kathiriya — Founder, GCCI",
    description:
      "Ek inspirational voice — Dr. Vallabhbhai Kathiriya, Founder of GCCI, ke vichaar.",
    year: 2013,
    location: "Gujarat",
  },
  {
    id: "my-slideshow-2014",
    youtubeId: "nM99dprFcqQ",
    title: "My Slideshow — A Glimpse",
    description:
      "2014 — Khushi Centre ke kaam ki ek jhalak, tasveeron ki zubaani.",
    year: 2014,
    location: "Delhi NCR",
  },
  {
    id: "world-environment-day-2016",
    youtubeId: "Qtp_pIOpdlI",
    title: "World Environment Day 2016",
    description:
      "2016 — Paryavaran ki raksha ka sankalp. Awareness se action tak ka safar.",
    year: 2016,
    location: "Pan India",
  },
  {
    id: "haryana-field-visit-2016",
    youtubeId: "6bBD6GEYZXY",
    title: "Haryana — Field Visit",
    description:
      "2016 — Haryana me Khushi Centre ki field activities aur community outreach.",
    year: 2016,
    location: "Haryana",
  },
  {
    id: "viksit-bharat-2025",
    youtubeId: "JZ0v4sfa2TA",
    title: "Hum Sabka Sapna — Ek Viksit Bharat",
    description:
      "2025 — #ViksitBharatAbhiyan #Vision2047 — ek naye Bharat ka sapna, sabke saath.",
    year: 2025,
    location: "Pan India",
  },
  {
    id: "voices-renu-kulshrestha-2025",
    youtubeId: "wC5FzkCgBL8",
    title: "Renu Kulshrestha",
    description:
      "Executive Director, Khushi Centre — Panchgauvya Se Panchparivartan 2025.",
    year: 2025,
    location: "Khushi Centre",
    collection: "voices-2025",
  },
  {
    id: "voices-saket-mani-trivedi-2025",
    youtubeId: "03uD076ZF0E",
    title: "Saket Mani Trivedi",
    description:
      "Founder, Khushi Centre — Panchgauvya Se Panchparivartan 2025.",
    year: 2025,
    location: "Khushi Centre",
    collection: "voices-2025",
  },
  {
    id: "voices-abhinay-sharma-2025",
    youtubeId: "9IyJvtg-MCg",
    title: "Abhinay Sharma",
    description:
      "Agriculture Programme Head — Panchgauvya Se Panchparivartan 2025.",
    year: 2025,
    location: "Khushi Centre",
    collection: "voices-2025",
  },
  {
    id: "voices-nandani-bhojraj-2025",
    youtubeId: "DCaGkGo4N0s",
    title: "Nandani Bhojraj",
    description:
      "Member Secretary, Khushi Centre — Panchgauvya Se Panchparivartan 2025.",
    year: 2025,
    location: "Khushi Centre",
    collection: "voices-2025",
  },
  {
    id: "voices-mukta-sharma-2025",
    youtubeId: "1nJXjqTa8jk",
    title: "Mukta Sharma",
    description:
      "Treasurer, Khushi Centre — Panchgauvya Se Panchparivartan 2025.",
    year: 2025,
    location: "Khushi Centre",
    collection: "voices-2025",
  },
  {
    id: "cancer-rashmi-singh-2026",
    youtubeId: "PO-EutVmyT0",
    title: "Dr. Rashmi Singh, IAS",
    description:
      "Secretary, Department of Women & Child Development, Government of NCT of Delhi.",
    year: 2026,
    location: "Cancer Mukt Delhi University Abhiyan",
    collection: "cancer-2026",
  },
  {
    id: "cancer-saket-mani-trivedi-2026",
    youtubeId: "svSJVlNoFrk",
    title: "Saket Mani Trivedi",
    description:
      "Convener, Cancer Mukt Bharat Abhiyan.",
    year: 2026,
    location: "Cancer Mukt Delhi University Abhiyan",
    collection: "cancer-2026",
  },
  {
    id: "cancer-neena-pandey-2026",
    youtubeId: "kbQtQ8zch5I",
    title: "Prof. Neena Pandey",
    description:
      "Head, Department of Social Work, University of Delhi.",
    year: 2026,
    location: "Cancer Mukt Delhi University Abhiyan",
    collection: "cancer-2026",
  },
  {
    id: "cancer-shashi-rani-dev-2026",
    youtubeId: "Q38EcJUr7jg",
    title: "Prof. Shashi Rani Dev",
    description:
      "Associate Professor, Department of Social Work, University of Delhi.",
    year: 2026,
    location: "Cancer Mukt Delhi University Abhiyan",
    collection: "cancer-2026",
  },
  {
    id: "cancer-renu-kulshrestha-2026",
    youtubeId: "RiuXgfM8VRw",
    title: "Dr. Renu Kulshrestha",
    description:
      "Executive Director, Khushi Centre for Rehabilitation & Research.",
    year: 2026,
    location: "Cancer Mukt Delhi University Abhiyan",
    collection: "cancer-2026",
  },
];

// Auto-generate years for filter tabs
const videoYears = Array.from(new Set(videos.map((v) => v.year))).sort(
  (a, b) => a - b
);

export default function VideoGalleryPage() {
  const [activeYear, setActiveYear] = useState<number | "all">("all");
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);

  const filtered = useMemo(() => {
    const list =
      activeYear === "all"
        ? videos
        : videos.filter((v) => v.year === activeYear);
    return [...list].sort((a, b) => a.year - b.year);
  }, [activeYear]);

  const voices2025 = filtered.filter(
    (video) => video.collection === "voices-2025"
  );
  const cancer2026 = filtered.filter(
    (video) => video.collection === "cancer-2026"
  );
  const remaining = filtered.filter((video) => !video.collection);

  const renderVideoGrid = (list: Video[]) => (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((video) => (
        <div
          key={video.id}
          className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
        >
          <div className="relative aspect-video w-full bg-black">
            <iframe
              src={`https://www.youtube.com/embed/${video.youtubeId}?rel=0&modestbranding=1&iv_load_policy=3&color=white`}
              title={video.title}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
            <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
              {video.year}
            </span>
            <button
              onClick={() => setActiveVideo(video)}
              aria-label={`Open ${video.title} fullscreen`}
              className="absolute bottom-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white opacity-0 backdrop-blur transition group-hover:opacity-100 hover:bg-black/90"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-4 w-4"
              >
                <path
                  d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
          <div className="p-5">
            <h3 className="text-base font-semibold text-gray-900 sm:text-lg">
              {video.title}
            </h3>
            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-gray-600">
              {video.description}
            </p>
            {video.location && (
              <div className="mt-3 flex items-center gap-1 text-xs text-gray-500">
                <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
                {video.location}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );

  // Lock scroll + close on ESC when modal open
  useEffect(() => {
    if (!activeVideo) return;
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && setActiveVideo(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeVideo]);

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-brand-dark via-[#062b16] to-black">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(60% 50% at 50% 0%, rgba(34,197,94,0.35), transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 py-24 text-center text-white sm:px-6 lg:px-8 lg:py-32">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-white/90 backdrop-blur">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            2008 — 2026 · Ek Safar
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Har Video, Ek Kahani.
            <br />
            <span className="bg-gradient-to-r from-emerald-300 to-emerald-500 bg-clip-text text-transparent">
              Har Kahani, Ek Badlav.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            18 saal ka safar — gaon se shehar tak, bachchon ki muskaan se
            buzurgon ki duaaon tak. Ye videos sirf clips nahi, hamare dil ki
            kahaniyan hain.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-white/70">
            <span className="flex items-center gap-2">
              <span className="text-2xl font-semibold text-white">
                {videos.length}
              </span>
              Stories
            </span>
            <span className="h-4 w-px bg-white/20" />
            <span className="flex items-center gap-2">
              <span className="text-2xl font-semibold text-white">18</span>
              Years
            </span>
            <span className="h-4 w-px bg-white/20" />
            <span className="flex items-center gap-2">
              <span className="text-2xl font-semibold text-white">∞</span>
              Muskaanein
            </span>
          </div>
        </div>
      </section>

      {/* ============ YEAR FILTER ============ */}
      <section className="sticky top-[70px] z-40 border-b border-gray-100 bg-white/90 backdrop-blur lg:top-[84px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="scrollbar-hide flex gap-2 overflow-x-auto py-4">
            <button
              onClick={() => setActiveYear("all")}
              className={
                "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition " +
                (activeYear === "all"
                  ? "bg-brand text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200")
              }
            >
              All Years
            </button>
            {videoYears.map((year) => (
              <button
                key={year}
                onClick={() => setActiveYear(year)}
                className={
                  "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition " +
                  (activeYear === year
                    ? "bg-brand text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200")
                }
              >
                {year}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ============ VIDEO GRID — DIRECT PLAYER ============ */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        {filtered.length === 0 ? (
          <p className="py-20 text-center text-gray-500">
            Is saal ki videos jald aa rahi hain...
          </p>
        ) : (
          <>
            {voices2025.length > 0 && (
              <div className="mb-10">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">
                  2025 · Voices of Change
                </p>
                <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
                  Voices of Change (Panchgauvya Se Panchparivartan 2025)
                </h2>
                <p className="mt-3 max-w-3xl text-gray-600">
                  Real stories from the communities we serve — in their own words.
                </p>
                <div className="mt-6">{renderVideoGrid(voices2025)}</div>
              </div>
            )}

            {cancer2026.length > 0 && (
              <div className="mb-10">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">
                  2026 · Watch the event
                </p>
                <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
                  Voices from the Cancer Mukt Delhi University Abhiyan 2026
                </h2>
                <p className="mt-3 max-w-3xl text-gray-600">
                  Watch reflections and messages from the people who joined the 2026 campaign.
                </p>
                <div className="mt-6">{renderVideoGrid(cancer2026)}</div>
              </div>
            )}

            {remaining.length > 0 && (
              <div className={voices2025.length || cancer2026.length ? "mt-16" : ""}>
                <h2 className="mb-6 text-2xl font-bold text-gray-900 sm:text-3xl">
                  More Stories
                </h2>
                {renderVideoGrid(remaining)}
              </div>
            )}
          </>
        )}
      </section>

      {/* ============ CLOSING ============ */}
      <section className="bg-gray-50/60 py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand">
            Aage Ka Safar
          </p>
          <h2 className="mt-3 text-2xl font-semibold text-gray-900 sm:text-3xl">
            2026 se aage — ek aur kahani likhni hai.
          </h2>
          <p className="mt-4 text-gray-700">
            Har saal, har video, har muskaan — ye sirf shuruaat hai. Aapka saath
            is safar ko aur rang dega.
          </p>
          <a
            href="https://www.instagram.com/khushicentre2008/"
            className="mt-8 inline-flex rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-brand-dark"
          >
            Be a Part of Our Story
          </a>
        </div>
      </section>

      {/* ============ CINEMATIC MODAL (fullscreen) ============ */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveVideo(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl bg-black shadow-2xl ring-1 ring-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveVideo(null)}
              aria-label="Close video"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white/90 backdrop-blur transition hover:bg-black/80 hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-5 w-5"
              >
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>

            <div className="relative aspect-video w-full bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0&modestbranding=1&iv_load_policy=3&color=white`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            </div>

            <div className="bg-gradient-to-t from-black via-black/95 to-black/80 px-6 py-5 text-white">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                <span className="rounded-full bg-white/10 px-3 py-1 text-white/90">
                  {activeVideo.year}
                </span>
                {activeVideo.location && (
                  <span className="flex items-center gap-1 text-white/70">
                    <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
                    {activeVideo.location}
                  </span>
                )}
              </div>
              <h3 className="mt-3 text-lg font-semibold sm:text-xl">
                {activeVideo.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/80">
                {activeVideo.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}