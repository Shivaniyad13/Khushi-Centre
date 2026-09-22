import Image from "next/image";
import SectionTitle from "@/components/sections/SectionTitle";

export default function ProgrammeHead({
  name,
  designation,
  image,
  bio,
}: {
  name: string;
  designation: string;
  image: string;
  bio: string[];
}) {
  return (
    <section className="bg-brand-light">
      <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle
          align="left"
          eyebrow="Programme Head"
          title={name}
        />
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          <div className="relative aspect-square overflow-hidden rounded-2xl md:col-span-1">
            <Image
              src={image}
              alt={name}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
            />
          </div>
          <div className="md:col-span-2">
            <p className="text-sm font-medium uppercase tracking-wide text-brand">
              {designation}
            </p>
            <div className="mt-4 space-y-4 text-gray-700">
              {bio.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}