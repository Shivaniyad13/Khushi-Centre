import Image from "next/image";

export default function ProgrammeHero({
  eyebrow = "Our Programme",
  title,
  subtitle,
  image,
}: {
  eyebrow?: string;
  title: string;
  subtitle: string;
  image: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-dark">
      <div className="absolute inset-0 -z-10">
        <Image
          src={image}
          alt={title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-brand-dark/70" />
      </div>
      <div className="mx-auto max-w-7xl px-4 py-20 text-center text-white sm:px-6 lg:px-8 lg:py-28">
        <p className="text-sm font-semibold uppercase tracking-widest text-white/80">
          {eyebrow}
        </p>
        <h1 className="mt-3 text-4xl font-bold sm:text-5xl">{title}</h1>
        <p className="mx-auto mt-4 max-w-2xl text-white/90">{subtitle}</p>
      </div>
    </section>
  );
}