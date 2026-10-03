import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { programmes } from "@/data/programmes";
import { siteConfig } from "@/data/site";
import ProgrammeTeamSection from "@/components/sections/ProgrammeTeamSection";

type Params = { slug: string };

export function generateStaticParams() {
  return programmes.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const programme = programmes.find((p) => p.slug === slug);
  if (!programme) return { title: "Programme Not Found" };
  return {
    title: `${programme.title} | ${siteConfig.name}`,
    description: programme.shortDesc,
  };
}

export default async function ProgrammeDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const programme = programmes.find((p) => p.slug === slug);
  if (!programme) notFound();

  const others = programmes.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-brand-dark">
        <div className="absolute inset-0 -z-10">
          <Image
            src={programme.img}
            alt={programme.title}
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-brand-dark/70" />
        </div>
        <div className="mx-auto max-w-7xl px-4 py-20 text-center text-white sm:px-6 lg:px-8 lg:py-28">
          <p className="text-sm font-semibold uppercase tracking-widest text-white/80">
            Our Programme
          </p>
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
            {programme.title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-white/90">
            {programme.shortDesc}
          </p>
        </div>
      </section>

      {/* Body */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <p className="text-lg leading-relaxed text-gray-700">
          {programme.desc}
        </p>

        <h2 className="mt-10 text-2xl font-bold text-gray-900">What we do</h2>
        <ul className="mt-5 grid grid-cols-1 gap-3 text-gray-700 sm:grid-cols-2">
          {programme.points.map((pt) => (
            <li
              key={pt}
              className="flex items-start gap-2 rounded-md border border-gray-100 bg-gray-50/60 p-3"
            >
              <span className="text-brand">✔</span>
              <span>{pt}</span>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link
            href="/donate-now"
            className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-brand-dark"
          >
            Support Us
          </Link>
          <Link
            href="/our-programme"
            className="rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-800 transition hover:border-brand hover:text-brand"
          >
            ← All Programmes
          </Link>
        </div>
      </section>

      {/* ================= TEAM SECTION (id="team") ================= */}
      <ProgrammeTeamSection slug={slug} />

      {/* Related programmes */}
      <section className="border-t border-gray-100 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Explore other programmes
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <Link
                key={p.slug}
                href={`/our-programme/${p.slug}`}
                className="group overflow-hidden rounded-lg border border-gray-100 bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={p.img}
                    alt={p.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-brand">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600">
                    {p.shortDesc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}