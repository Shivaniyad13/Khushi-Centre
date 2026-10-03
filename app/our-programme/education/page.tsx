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
    image: "/images/team/3.png",
  },
  {
    name: "Mandvi Kumari",
    image: "/images/team/4.png",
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
        <SectionTitle align="center" title="Education Team" />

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
            title="Education for Lasting Change"
          />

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
                  src="/images/programme-health.jpg"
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