import Image from "next/image";
import { cancerMuktBharatGalleryImages } from "@/data/cancer-mukt-bharat";

export default function CancerMuktBharatGalleryPage() {
  return (
    <>
      <section aria-label="Cancer Mukt Bharat Abhiyan banner" className="w-full overflow-hidden bg-white">
        <h1 className="sr-only">Cancer Mukt Bharat Abhiyan Images</h1>
        <Image
          src="/images/cancer-mukt-bharat-banner.png"
          alt="Cancer Mukt Delhi University Abhiyan — Leaving No Woman Behind"
          width={2048}
          height={768}
          priority
          sizes="100vw"
          className="h-auto w-full"
        />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {cancerMuktBharatGalleryImages.length === 0 ? (
          <p className="text-center text-gray-500">
            Event photos will appear here.
          </p>
        ) : (
          <div className="columns-2 gap-4 sm:columns-3 lg:columns-4 [&>*]:mb-4">
            {cancerMuktBharatGalleryImages.map((image) => (
              <a
                key={image.src}
                href={image.src}
                target="_blank"
                rel="noopener noreferrer"
                className="block break-inside-avoid overflow-hidden rounded-xl shadow-sm"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={600}
                  height={600}
                  unoptimized
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="h-auto w-full object-cover transition duration-300 hover:scale-105"
                />
              </a>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
