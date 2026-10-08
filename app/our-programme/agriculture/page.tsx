import Image from "next/image";
import Link from "next/link";
import SectionTitle from "@/components/sections/SectionTitle";
import ProgrammeHero from "@/components/sections/ProgrammeHero";
import { programmeTeams, leadership, teamMembers } from "@/data/team";

export const metadata = {
  title: "Agriculture | Khushi Centre",
  description:
    "Eco-friendly and sustainable agricultural practices for stronger rural communities.",
};

const agricultureHead = programmeTeams.find((t) => t.slug === "agriculture");

// Match cover image against leadership & teamMembers to fetch the name
const headName = agricultureHead?.cover
  ? leadership.find((l) => l.image === agricultureHead.cover)?.name ||
    teamMembers.find((t) => t.image === agricultureHead.cover)?.name ||
    null
  : null;

export default function AgriculturePage() {
  return (
    <>
      {/* Hero Section */}
      <ProgrammeHero
        title="Agriculture"
        subtitle="Promoting eco-friendly and sustainable farming for a greener tomorrow."
        image="/images/programme-agriculture.jpg"
      />

      {/* Programme Head */}
      {agricultureHead?.cover && (
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionTitle align="center" title="Programme Head" />

          <div className="mt-12 flex flex-col items-center">
            <div className="w-56 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm sm:w-64">
              <div className="relative h-56 w-full bg-gradient-to-br from-brand/5 via-white to-brand/10 p-4 sm:h-64">
                <Image
                  src={agricultureHead.cover}
                  alt={headName || "Programme Head"}
                  fill
                  sizes="(min-width: 640px) 256px, 224px"
                  className="object-contain p-4"
                />
              </div>
            </div>
            {headName && (
              <p className="mt-4 text-center text-base font-semibold text-gray-900">
                {headName}
              </p>
            )}
          </div>
        </section>
      )}

      {/* About the Programme */}
      <section className="bg-gray-50/60 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            align="center"
            eyebrow="About the Programme"
            title="Sustainable Farming for Rural Prosperity"
          />

          <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
            {/* Left: Content */}
            <div className="space-y-5">
              <p className="hyphens-auto text-base leading-relaxed text-gray-700 lg:text-justify">
                We support sustainable farming practices that empower farmers
                to improve productivity, strengthen livelihoods, and protect
                natural resources for future generations.
              </p>

              <p className="hyphens-auto text-base leading-relaxed text-gray-700 lg:text-justify">
                Khushi is led by eminent young scientists, leaders, and
                administrators committed to addressing socio-economic
                challenges, environmental hazards, and strengthening the
                capacity of local communities to become self-reliant.
              </p>

              <p className="hyphens-auto text-base leading-relaxed text-gray-700 lg:text-justify">
                Our evidence-based interventions focus on building Peace,
                Prosperity, and Resilience through sustainable farming, soil
                and water conservation, organic farming, crop diversification,
                and capacity-building programs for small and marginal farmers.
              </p>

              <p className="hyphens-auto text-base leading-relaxed text-gray-700 lg:text-justify">
                We also contribute to national and state-level consultations
                and the development of manuals and guidelines promoting
                sustainable and climate-resilient agriculture. Through
                knowledge sharing and community engagement, we help farmers
                adopt practical and environmentally responsible farming
                practices.
              </p>
            </div>

            {/* Right: Image */}
            <div className="w-full">
              <div className="relative h-80 w-full overflow-hidden rounded-2xl shadow-lg sm:h-96 lg:h-[32rem]">
                <Image
                  src="/images/programme-agriculture.jpg"
                  alt="Agriculture programme"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <Link
          href="/donate-now"
          className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-brand-dark"
        >
          Support this Programme
        </Link>
      </section>
    </>
  );
}