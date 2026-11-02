import fs from "fs";
import path from "path";
import Image from "next/image";
import Link from "next/link";
import { cancerMuktBharatGalleryImages } from "@/data/cancer-mukt-bharat";

export default function GalleryPage() {
  const dir = path.join(process.cwd(), "public", "gallery");
  let files: string[] = [];
  try {
    files = fs
      .readdirSync(dir)
      .filter((f) => /\.(jpe?g|png|webp|gif)$/i.test(f))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  } catch {}

  return (
    <>
      <section className="relative isolate overflow-hidden bg-brand-dark">
        <div className="mx-auto max-w-7xl px-4 py-20 text-center text-white sm:px-6 lg:px-8 lg:py-28">
          <h1 className="text-4xl font-bold sm:text-5xl">Image Gallery</h1>
          <p className="mx-auto mt-4 max-w-2xl text-white/90">
            Khushi Centre for Rehabilitation & Research, founded in 2006 and registered in 2008, has been at the forefront of creating positive change in communities across Delhi and beyond.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
          Event Galleries
        </h2>
        <Link
          href="/gallery/cancer-mukt-bharat"
          className="group mt-8 block overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
        >
          <div className="grid md:grid-cols-[minmax(0,1.3fr)_minmax(260px,1fr)]">
            <div className="relative aspect-[16/9] overflow-hidden bg-brand-dark md:aspect-auto md:min-h-72">
              <Image
                src={
                  cancerMuktBharatGalleryImages[0]?.src ??
                  "/images/campaigns/campaign-breast-cancer.png"
                }
                alt="Cancer Mukt Bharat Abhiyan event gallery cover"
                fill
                unoptimized
                sizes="(max-width: 768px) 100vw, 65vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-brand-dark shadow">
                Event Gallery
              </span>
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand">
                {cancerMuktBharatGalleryImages.length} photos
              </p>
              <h3 className="mt-2 text-2xl font-bold text-gray-900 transition-colors group-hover:text-brand sm:text-3xl">
                Cancer Mukt Bharat Abhiyan
              </h3>
              <p className="mt-3 text-gray-600">
                Open this event album to view all campaign photos.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 font-semibold text-brand">
                Open gallery <span aria-hidden="true">→</span>
              </span>
            </div>
          </div>
        </Link>

        {files.length === 0 ? (
          <p className="mt-16 text-center text-gray-500">No Images</p>
        ) : (
          <>
            <h2 className="mt-16 text-2xl font-bold text-gray-900 sm:text-3xl">
              Other Images
            </h2>
            <div className="mt-8 columns-2 gap-4 sm:columns-3 lg:columns-4 [&>*]:mb-4">
              {files.map((f) => (
                <a
                  key={f}
                  href={"/gallery/" + f}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block break-inside-avoid overflow-hidden rounded-xl shadow-sm"
                >
                  <Image
                    src={"/gallery/" + f}
                    alt="Khushi Centre gallery"
                    width={600}
                    height={600}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="h-auto w-full object-cover transition duration-300 hover:scale-105"
                  />
                </a>
              ))}
            </div>
          </>
        )}
      </section>
    </>
  );
}
