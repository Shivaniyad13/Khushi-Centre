import fs from "fs";
import path from "path";
import Image from "next/image";
import SectionTitle from "@/components/sections/SectionTitle";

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
        <SectionTitle
          eyebrow="Photos"
          title="Through Our Initiatives"
          subtitle="We promote social inclusion, environmental awareness, and community empowerment."
        />

        {files.length === 0 ? (
          <p className="mt-12 text-center text-gray-500">
            Koi image nahi mili. /public/gallery folder me gallery-01.jpg ... daalo.
          </p>
        ) : (
          <>
            <p className="mt-6 text-center text-sm text-gray-500">
              {files.length} photos
            </p>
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
