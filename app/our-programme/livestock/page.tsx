import Image from "next/image";
import Link from "next/link";
import SectionTitle from "@/components/sections/SectionTitle";
import ProgrammeHero from "@/components/sections/ProgrammeHero";

export const metadata = {
  title: "Livestock | Khushi Centre",
  description:
    "Sustainable livestock care, training, and veterinary support for resilient communities.",
};

const teamMembers = [

  {
    name: "Abhinav Kulshrestha",
    image: "/images/team/member-2.jpg",
  },
  {
    name: "Adv. Ashutosh Bansal",
    image: "/images/team/head-livestock.jpg",
  },

  {
    name: "Prof. R.S. Chauhan",
    image: "/images/team/member-1.jpg",
  },

  {
    name: "Dr. Balram Sahu",
    image: "/images/team/member-3.jpg",
  },
];

const impactProjects = [
  {
    number: "01",
    title: "Panchgavya se Panchparivartan",
    launchDate: null,
    endDate: null,
    description:
      "Promoting Panchgavya and its five-fold transformation for sustainable agriculture, health, and rural livelihoods.",
    outcome:
      "Revived traditional knowledge, supported organic farming, and improved rural self-reliance.",
  },
];

export default function LivestockPage() {
  return (
    <>
      {/* Hero Section */}
      <ProgrammeHero
        title="Livestock"
        subtitle="Sustainable livestock care, training, and veterinary support for resilient communities."
        image="/images/programme-livestock.jpg"
      />

      {/* Team Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle
          align="center"
          // eyebrow="Our Team"
          title="Livestock Team"
        />

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {teamMembers.map((member) => (
            <div
              key={member.name}
              className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition hover:shadow-md"
            >
              <div
                className="relative h-40 w-full overflow-hidden"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(0,128,0,0.10), rgba(0,128,0,0.20))",
                }}
              >
                {/* Emoji fallback (bottom layer, always visible) */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 z-0 flex items-center justify-center"
                >
                  <span
                    className="text-6xl leading-none"
                    style={{ fontSize: "4rem" }}
                  >
                    👤
                  </span>
                </div>

                {/* Image layer (top layer) — CSS background, silent on 404 */}
                {member.image ? (
                  <div
                    role="img"
                    aria-label={member.name}
                    className="absolute inset-0 z-10"
                    style={{
                      backgroundImage: `url("${member.image}")`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      backgroundRepeat: "no-repeat",
                    }}
                  />
                ) : null}
              </div>

              <div className="p-3 text-center">
                <h3 className="text-xs font-semibold text-gray-900 sm:text-sm">
                  {member.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About the Programme */}
      <section className="bg-gray-50/60 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            align="center"
            eyebrow="About the Programme"
            title="Sustainable Livestock & Rural Livelihoods"
          />

          <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
            {/* Left: Content */}

            <div className="space-y-5 text-gray-700">
              <p>
                We strengthen rural livelihoods through sustainable livestock care,
                veterinary support, training, and animal welfare initiatives, helping
                communities build healthier and more resilient livelihoods.
              </p>

              <p>
                Khushi is led by eminent young scientists, leaders, and administrators
                committed to addressing socio-economic challenges, environmental hazards,
                and strengthening the capacity of local communities to become
                self-reliant.
              </p>

              <p>
                Our evidence-based interventions focus on building Peace, Prosperity, and
                Resilience through preventive vaccination drives, veterinary training
                workshops, animal nutrition and welfare programs, disease awareness
                campaigns, and capacity building for local farmers.
              </p>

              <p>
                We also contribute to national and state-level consultations and the
                development of manuals and guidelines related to livestock health,
                veterinary care, and sustainable livestock management. Our work aims to
                reduce animal disease and mortality while promoting responsible and
                informed livestock care.
              </p>
            </div>

            {/* Right: Sticky Livestock Image */}
            <div className="lg:sticky lg:top-24 lg:self-start">
              <div className="relative h-80 w-full overflow-hidden rounded-2xl shadow-lg sm:h-96 lg:h-[32rem]">
                <Image
                  src="/gallery/gallery-17.jpg"
                  alt="Livestock programme"
                  fill
                  priority
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* See Our Impact Projects */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle
          align="center"
          eyebrow="Our Work"
          title="See Our Impact Projects"
        />

        <div className="mt-12 space-y-8">
          {impactProjects.map((project) => (
            <div
              key={project.number}
              className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:shadow-md sm:p-8"
            >
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-[auto_1fr]">
                <span className="text-5xl font-bold text-brand/30">
                  {project.number}
                </span>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {project.title}
                  </h3>

                  {/* Date badges - only shown if launchDate or endDate exists */}
                  {(project.launchDate || project.endDate) && (
                    <div className="mt-2 flex flex-wrap gap-3 text-xs font-medium">
                      {project.launchDate && (
                        <span className="rounded-full bg-brand/10 px-3 py-1 text-brand">
                          Launched: {project.launchDate}
                        </span>
                      )}

                      {project.endDate && (
                        <span className="rounded-full bg-gray-100 px-3 py-1 text-gray-700">
                          Duration: {project.endDate}
                        </span>
                      )}
                    </div>
                  )}

                  <p className="mt-4 text-sm leading-relaxed text-gray-700">
                    {project.description}
                  </p>

                  <div className="mt-4 rounded-xl border border-gray-100 bg-gray-50/60 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                      What Happened
                    </p>

                    <p className="mt-1 text-sm text-gray-800">
                      {project.outcome}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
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