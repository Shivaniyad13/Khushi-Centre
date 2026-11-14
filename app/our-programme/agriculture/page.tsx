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

// ✅ Head member = members[0] (name, role, education, image sab yahin se)
const headMember = agricultureHead?.members?.[0];

// Fallback: agar members[0] me name na ho toh leadership/teamMembers se match karo
const fallbackLeader = agricultureHead?.cover
  ? leadership.find((l) => l.image === agricultureHead.cover) ||
  teamMembers.find((t) => t.image === agricultureHead.cover)
  : null;

const headName = headMember?.name || fallbackLeader?.name || null;
const headRole = headMember?.role || fallbackLeader?.role || null;
const headEducation =
  headMember?.education || fallbackLeader?.education || null;
const headImage = headMember?.image || agricultureHead?.cover || null;

export default function AgriculturePage() {
  return (
    <>
      {/* ================= HERO ================= */}
      <ProgrammeHero
        title="Agriculture"
        subtitle="Promoting eco-friendly and sustainable farming for a greener tomorrow."
        image="/images/programme-agriculture.jpg"
      />

      {/* ================= ABOUT + PROGRAMME HEAD (combined) ================= */}
      <section className="bg-gray-50/60 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            align="center"
            eyebrow="About the Programme"
            title="Sustainable Farming for Rural Prosperity"
          />

          {/* ✅ Programme Head — compact horizontal card */}
          {headImage && (
            <div className="mx-auto mt-10 max-w-3xl">
              <div className="flex flex-col items-center gap-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:flex-row sm:gap-6 sm:p-6">
                {/* Head Photo */}
                <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-2xl border border-gray-100 bg-gradient-to-br from-brand/5 via-white to-brand/10 sm:h-28 sm:w-28">
                  <Image
                    src={headImage}
                    alt={headName || "Programme Head"}
                    fill
                    sizes="112px"
                    className="object-contain p-2"
                  />
                </div>

                {/* Head Info */}
                <div className="text-center sm:text-left">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-brand/70">
                    Programme Head
                  </p>

                  {headName && (
                    <h3 className="mt-1 text-lg font-bold text-gray-900">
                      {headName}
                    </h3>
                  )}

                  {headRole && (
                    <p className="mt-0.5 text-sm font-medium text-brand">
                      {headRole}
                    </p>
                  )}

                  {headEducation && (
                    <p className="mt-1 text-xs font-medium leading-relaxed text-gray-600">
                      {headEducation}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Content + Image */}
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

      {/* ================= CTA ================= */}
      <section className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <Link
          href="https://support.khushicentre.in/"
          className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-brand-dark"
        >
          Support this Programme
        </Link>
      </section>
    </>
  );
}