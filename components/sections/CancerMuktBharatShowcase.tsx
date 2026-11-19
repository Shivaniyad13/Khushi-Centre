import Image from "next/image";
import Link from "next/link";
import SectionTitle from "@/components/sections/SectionTitle";
import {
  cancerMuktBharatGalleryImages,
  cancerMuktBharatVideos,
} from "@/data/cancer-mukt-bharat";

export default function CancerMuktBharatShowcase() {
  const featuredImages = cancerMuktBharatGalleryImages.slice(0, 4);

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-rose-50 py-16 sm:py-24">
      <div className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-emerald-200/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-12 h-72 w-72 rounded-full bg-rose-200/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Latest 2026 Gallery"
          title="Moments of Impact"
          subtitle="A look back at the Cancer Mukt Bharat Abhiyan—event moments, campaign photos, and messages from our guests."
        />

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-100 bg-white/80 p-5 shadow-sm sm:p-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
              Cancer Mukt Bharat Abhiyan
            </p>
            <h3 className="mt-1 text-xl font-bold text-gray-900 sm:text-2xl">
              Campaign Highlights
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-600">
              Photos from the event and reflections from the people who joined
              the campaign.
            </p>
          </div>
          <Link
            href="/gallery/cancer-mukt-bharat"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark"
          >
            View all event photos
            <span aria-hidden="true" className="ml-2">→</span>
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredImages.map((image, index) => (
            <Link
              key={image.src}
              href="/gallery/cancer-mukt-bharat"
              className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-gray-200 shadow-md"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition duration-500 group-hover:scale-105"
                priority={index === 0}
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-4 pb-4 pt-12 text-sm font-semibold text-white">
                Campaign moment {index + 1}
              </span>
            </Link>
          ))}
        </div>

        {cancerMuktBharatVideos.length > 0 && (
          <div className="mt-14">
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-rose-700">
                Watch the event
              </p>
              <h3 className="mt-1 text-2xl font-bold text-gray-900 sm:text-3xl">
                Voices from the  Cancer Mukt Delhi University Abhiyan 
              </h3>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {cancerMuktBharatVideos.map((video) => (
                <article
                  key={video.id}
                  className="overflow-hidden rounded-2xl bg-gray-950 shadow-lg"
                >
                  <div className="aspect-video">
                    <iframe
                      src={`https://www.youtube.com/embed/${video.id}?rel=0`}
                      title={`${video.title} — ${video.role}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      loading="lazy"
                      className="h-full w-full"
                    />
                  </div>
                  <div className="border-t border-white/10 p-4 text-white">
                    <p className="text-xs font-medium uppercase tracking-wider text-emerald-300">
                      {video.role}
                    </p>
                    <h4 className="mt-1 font-bold">{video.title}</h4>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
