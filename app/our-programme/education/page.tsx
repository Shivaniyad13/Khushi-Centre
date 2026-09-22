import Image from "next/image";
import Link from "next/link";
import SectionTitle from "@/components/sections/SectionTitle";
import ProgrammeHero from "@/components/sections/ProgrammeHero";

export const metadata = {
  title: "Education | Khushi Centre",
  description:
    "Non-formal education, awareness campaigns, and life knowledge for communities.",
};

const teamMembers = [
  {
    name: "Dr. Renu Kulshrestha",
    image: "/images/team/head-education.jpg",
  },
  {
    name: "Mandvi Kumari",
    image: "/images/team/member-1.jpg",
  },
  {
    name: "Alka Poddar",
    image: "/images/team/member-2.jpg",
  },
  {
    name: "Dr. Anant Madi",
    image: "/images/team/member-3.jpg",
  },
  {
    name: "Mrinal Kulshrestha",
    image: "/images/team/member-4.jpg",
  },
];

export default function EducationPage() {
  return (
    <>
      {/* Hero Section */}
      <ProgrammeHero
        title="Education"
        subtitle="Building informed communities through non-formal education and awareness."
        image="/images/programme-education.jpg"
      />

      {/* Team Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle
          align="center"
          // eyebrow="Our Team"
          title="Education Team"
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
            title="Education for Lasting Change"
          />

          <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
            {/* Left: Content */}
            <div className="space-y-5 text-gray-700">
              <p>
                We strengthen communities through inclusive education, skill
                development, and lifelong learning opportunities for every
                individual.
              </p>

              <p>
                The organization is led by eminent young scientists, leaders,
                and administrators who are committed to mitigating the
                challenges of socio-economic backwardness, environmental health
                hazards, and enhancing the capacity for making the local
                community self-reliant.
              </p>

              <p>
                Khushi interventions are evidence-based, focusing on building
                Peace, Prosperity, and Resilience. Few of our popular programs
                include Buy Back Environment, Green Ribbon Campaign, Swasth
                Bachpan Swasth Bhavishya Abhiyan, meaningful engagement
                programs for adolescents and youth, Smiling Borders, and
                Sampoorn Bharat Yatra.
              </p>

              <p>
                We have also contributed to the development and consultations
                of national and state policies on health, as well as the
                preparation of manuals globally for disaster risk reduction and
                climate change.
              </p>

              <p>
                Timely intervention is a powerful tool — not just in health,
                but in preventing the environmental health hazards that
                threaten communities. We believe education is the foundation
                for lasting change. When people are informed, they make better
                decisions — not only for their health but for their families,
                neighborhoods, and futures.
              </p>

              <p>
                That&apos;s why we prioritize non-formal education, training,
                and sensitizing communities. Our approach combines awareness
                campaigns, life knowledge on hygiene and nutrition, and mental
                well-being sessions to create a holistic impact.
              </p>
            </div>

            {/* Right: Sticky Education Image */}
            <div className="lg:sticky lg:top-24 lg:self-start">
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