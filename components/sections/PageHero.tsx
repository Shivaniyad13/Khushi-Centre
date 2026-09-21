import Image from "next/image";

export default function PageHero({ title, subtitle, bgImage = "/images/page-hero.jpg" }: { title: string; subtitle?: string; bgImage?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-dark">
      <Image src={bgImage} alt="" fill priority sizes="100vw" className="-z-10 object-cover opacity-40" />
      <div className="mx-auto max-w-7xl px-4 py-20 text-center text-white sm:px-6 lg:px-8 lg:py-28">
        <h1 className="text-3xl font-bold sm:text-4xl lg:text-5xl">{title}</h1>
        {subtitle && <p className="mx-auto mt-4 max-w-2xl text-white/90">{subtitle}</p>}
      </div>
    </section>
  );
}