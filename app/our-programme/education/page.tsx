import Image from "next/image";
import Link from "next/link";
import SectionTitle from "@/components/sections/SectionTitle";
import ProgrammeHero from "@/components/sections/ProgrammeHero";
import { programmeTeams, leadership, teamMembers } from "@/data/team";

export const metadata = {
  title: "Education | Khushi Centre",
  description:
    "Non-formal education, awareness campaigns, and life knowledge for communities.",
};

const educationHead = programmeTeams.find((t) => t.slug === "education");

// ✅ Head member = members[0] (name, role, education, image sab yahin se)
const headMember = educationHead?.members?.[0];

// Fallback: agar members[0] me name na ho toh leadership/teamMembers se match karo
const fallbackLeader = educationHead?.cover
  ? leadership.find((l) => l.image === educationHead.cover) ||
  teamMembers.find((t) => t.image === educationHead.cover)
  : null;

const headName = headMember?.name || fallbackLeader?.name || null;
const headRole = headMember?.role || fallbackLeader?.role || null;
const headEducation =
  headMember?.education || fallbackLeader?.education || null;
const headImage =
  headMember?.image || educationHead?.cover || null;

export default function EducationPage() {
  return (
    <>
      {/* ================= HERO ================= */}
      <ProgrammeHero
        title="Education"
        subtitle="Building informed communities through non-formal education and awareness."
        image="/images/programme-education.jpg"
      />

      {/* ================= ABOUT + PROGRAMME HEAD (combined) ================= */}
      <section className="bg-gray-50/60 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            align="center"
            eyebrow="About the Programme"
            title="Education for Lasting Change"
          />

          {/* ✅ Programme Head — compact horizontal card */}
          {headImage && (
            <div className="mx-auto mt-10 max-w-3xl">
              <div className="flex flex-col items-center gap-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:flex-row sm:gap-6 sm:p-6">
                {/* Head Photo */}
                <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-2xl border border-gray-100 sm:h-28 sm:w-28">
                  <Image
                    src={headImage}
                    alt={headName || "Programme Head"}
                    fill
                    sizes="112px"
                    className="object-cover object-top"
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
                We strengthen communities through inclusive education, skill
                development, and lifelong learning opportunities, with a focus
                on empowering individuals and creating sustainable community
                development.
              </p>

              <p className="hyphens-auto text-base leading-relaxed text-gray-700 lg:text-justify">
                Khushi is led by eminent young scientists, leaders, and
                administrators committed to addressing socio-economic
                challenges, environmental health hazards, and building the
                capacity of local communities to become self-reliant.
              </p>

              <p className="hyphens-auto text-base leading-relaxed text-gray-700 lg:text-justify">
                Our evidence-based interventions focus on building Peace,
                Prosperity, and Resilience through programs such as Buy Back
                Environment, Green Ribbon Campaign, Swasth Bachpan Swasth
                Bhavishya Abhiyan, adolescent and youth engagement programs,
                Smiling Borders, and Sampoorn Bharat Yatra.
              </p>

              <p className="hyphens-auto text-base leading-relaxed text-gray-700 lg:text-justify">
                We believe education and timely intervention are foundations
                for lasting change. Through non-formal education, training,
                awareness campaigns, and community sensitization on hygiene,
                nutrition, mental well-being, environmental safety, disaster
                risk reduction, and climate change, we empower communities to
                make informed decisions and build healthier, resilient futures.
              </p>
            </div>

            {/* Right: Image */}
            <div className="w-full">
              <div className="relative h-80 w-full overflow-hidden rounded-2xl shadow-lg sm:h-96 lg:h-[32rem]">
                <Image
                  src="/images/programme-education.jpg"
                  alt="Education programme"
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