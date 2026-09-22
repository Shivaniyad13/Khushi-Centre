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
    name: "Shashikant",
    image: "/images/team/member-1.jpg",
  },
  {
    name: "Dr. Karuna Shankar",
    image: "/images/team/member-2.jpg",
  },
  {
    name: "Guru Prasad",
    image: "/images/team/member-3.jpg",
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
        <SectionTitle
          align="center"
          // eyebrow="Our Team"
          title="Agriculture Team"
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
            title="Sustainable Farming for Rural Prosperity"
          />

          <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
            {/* Left: Content */}
            <div className="space-y-5 text-gray-700">
              <p>
                We support sustainable farming practices, empowering farmers to
                enhance productivity and protect natural resources.
              </p>

              <p>
                The organization is led by eminent young scientists, leaders,
                and administrators who are committed to mitigating the
                challenges of socio-economic backwardness, environmental
                hazards, and enhancing the capacity of local communities to be
                self-reliant.
              </p>

              <p>
                Khushi interventions are evidence-based, focusing on building
                Peace, Prosperity, and Resilience. Few of our popular programs
                in agriculture include sustainable farming practices, soil and
                water conservation initiatives, organic farming promotion, crop
                diversification projects, and capacity-building programs for
                small and marginal farmers.
              </p>

              <p>
                We have also contributed to the development and consultations
                of national and state policies on agriculture, as well as the
                preparation of manuals and guidelines globally for sustainable
                and climate-resilient farming practices.
              </p>

              <p>
                The organization is led by eminent young scientists, leaders,
                and administrators who are committed to mitigating the
                challenges of socio-economically backward communities,
                environmental hazards, and who are committed to promoting
                sustainable agriculture, improving farmers’ livelihoods, and
                enhancing the capacity of the local community to adopt
                climate-smart farming practices. Who are committed to
                increasing crop productivity, supporting small and marginal
                farmers, and enhancing the capacity of the local community to
                be self-reliant.
              </p>

              <p>
                Khushi interventions are evidence-based, focusing on building
                Peace, Prosperity, and Resilience. Few of our popular programs
                in agriculture are sustainable farming practices, soil and
                water conservation initiatives, organic farming promotion, crop
                diversification projects, and capacity-building programs for
                farmers.
              </p>

              <p>
                We have also contributed to the development and consultations
                of national and state policies on agriculture, as well as the
                preparation of manuals and guidelines globally for sustainable
                and climate-resilient farming practices.
              </p>
            </div>

            {/* Right: Sticky Agriculture Image */}
            <div className="lg:sticky lg:top-24 lg:self-start">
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