import Image from "next/image";
import Link from "next/link";
import SectionTitle from "@/components/sections/SectionTitle";
import ProgrammeHero from "@/components/sections/ProgrammeHero";

export const metadata = {
  title: "Disaster | Khushi Centre",
  description:
    "Emergency aid, disaster preparedness, and long-term rehabilitation for resilient communities.",
};

const teamMembers = [
  {
    name: "Saket Mani Trivedi",
    image: "/images/team/1.png",
  },
  {
    name: "Kernel Vinod Kumar",
    image: "/images/team/head-disaster.jpg",
  },
  {
    name: "Anuj Tiwari",
    image: "/images/team/member-2.jpg",
  },
  {
    name: "Shailendra Tikku",
    image: "/images/team/member-3.jpg",
  },
  {
    name: "Wing Commander Praful Bakshi",
    image: "/images/team/member-4.jpg",
  },
];

const impactProjects = [
  {
    number: "01",
    title: "Kosi Challenge",
    launchDate: "18/08/2008",
    endDate: "20/08/2010",
    description:
      "A dedicated disaster response and rehabilitation initiative focused on the Kosi river region, providing emergency relief, flood preparedness, and long-term community resilience.",
    outcome:
      "Strengthened disaster preparedness, provided timely relief during floods, and supported rehabilitation of affected communities in the Kosi belt.",
  },
  
  
];

export default function DisasterPage() {
  return (
    <>
      {/* Hero Section */}
      <ProgrammeHero
        title="Disaster"
        subtitle="We strengthen community resilience through preparedness, response, and recovery programs during disasters and crises."
        image="/images/programme-disaster.jpg"
      />

      {/* Team Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle
          align="center"
          // eyebrow="Our Team"
          title=" Disaster Response Team"
        />

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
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
            title="Disaster Response & Community Resilience"
          />

          <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
            {/* Left: Content */}
            <div className="space-y-5 text-gray-700">
              <p>
                We strengthen community resilience through disaster preparedness,
                emergency response, and recovery programs, helping communities better
                prepare for and recover from natural and man-made disasters.
              </p>

              <p>
                Khushi is led by eminent young scientists, leaders, and administrators
                committed to addressing socio-economic challenges, environmental hazards,
                and strengthening the capacity of local communities to become
                self-reliant and resilient.
              </p>

              <p>
                Our evidence-based interventions focus on building Peace, Prosperity, and
                Resilience through community disaster preparedness workshops, early
                warning systems, relief and rehabilitation initiatives, resilience
                training, and capacity development for local disaster response teams.
              </p>

              <p>
                We also contribute to national and state-level consultations and the
                development of manuals and guidelines related to disaster risk reduction
                and climate resilience, supporting communities in reducing disaster
                risks and strengthening local emergency response capacities.
              </p>
            </div>
            {/* Right: Sticky Disaster Image */}
            <div className="lg:sticky lg:top-24 lg:self-start">
              <div className="relative h-80 w-full overflow-hidden rounded-2xl shadow-lg sm:h-96 lg:h-[32rem]">
                <Image
                  src="/images/programme-disaster.jpg"
                  alt="Disaster response programme"
                  fill
                  priority
                  className="object-cover"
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