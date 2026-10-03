import Image from "next/image";
import Link from "next/link";
import SectionTitle from "@/components/sections/SectionTitle";
import ProgrammeHero from "@/components/sections/ProgrammeHero";

export const metadata = {
  title: "Agriculture | Khushi Centre",
  description:
    "Eco-friendly and sustainable agricultural practices for stronger rural communities.",
};

const teamMembers = [
  {
    name: "Dr. K.K. Singh",
    image: "/images/team/head-agriculture.jpg",
  },
  {
    name: "Prof.Guru Prasad",
    image: "/images/team/member-3.jpg",
  },
  {
    name: "Dr. Karuna Shankar",
    image: "/images/team/member-2.jpg",
  },
  {
    name: "Shashikant",
    image: "/images/team/member-1.jpg",
  },
];

export default function AgriculturePage() {
  return (
    <>
      {/* Hero Section */}
      <ProgrammeHero
        title="Agriculture"
        subtitle="Promoting eco-friendly and sustainable farming for a greener tomorrow."
        image="/images/programme-agriculture.jpg"
      />

      {/* Team Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle align="center" title="Agriculture Team" />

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