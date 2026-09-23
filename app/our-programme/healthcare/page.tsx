import Image from "next/image";
import Link from "next/link";
import SectionTitle from "@/components/sections/SectionTitle";
import ProgrammeHero from "@/components/sections/ProgrammeHero";

export const metadata = {
  title: "Healthcare | Khushi Centre",
  description:
    "Preventive care, mental health support, and community wellness programmes.",
};

const images = {
  hero: "/images/programme-health.jpg",
  about: "/images/programme-health.jpg",
  team: {
    anurag: "/images/team/11.jpg",
    rakhi: "/images/team/member-1.jpg",
    swati: "/images/team/member-2.jpg",
    nandni: "/images/team/member-3.jpg",
    prakash: "/images/team/member-4.jpg",
    jyoti: "/images/team/member-5.jpg",
  },
};

const teamMembers = [
  {
    name: "Dr. Anurag Srivastava",
    image: images.team.anurag,
  },
  {
    name: "Dr. Rakhi",
    image: images.team.rakhi,
  },
  {
    name: "Dr. Swati",
    image: images.team.swati,
  },
  {
    name: "Dr. Nandni Bhojraj",
    image: images.team.nandni,
  },
  {
    name: "Dr. Prakash Jha",
    image: images.team.prakash,
  },
  {
    name: "Dr. Jyoti Singh",
    image: images.team.jyoti,
  },
];

const impactProjects = [
  {
    number: "01",
    title: "Swasth Bachpan Se Swasth Bhavishya Abhiyan",
    launchDate: "5/06/2008",
    endDate: "20/08/2013",
    description:
      "A flagship initiative focused on child health, nutrition, immunisation, and early-stage development to build a healthier future for every child.",
    outcome:
      "Thousands of children covered through growth monitoring, nutrition support, and preventive healthcare interventions.",
  },
  {
    number: "02",
    title: "Meaningful Engagement and Health Cares Support Program for Old Age",
    launchDate: "24/04/2008",
    endDate: "20/08/2012",
    description:
      "Providing accessible preventive care, health check-ups, awareness drives, and essential healthcare services to underserved communities.",
    outcome:
      "Improved health outcomes, early detection of diseases, and enhanced community awareness about preventive healthcare.",
  },
  {
    number: "03",
    title: "Green Ribbon Campaign",
    launchDate: null,
    endDate: null,
    description:
      "An awareness campaign promoting mental health, well-being, and social inclusion while reducing the stigma around mental illness.",
    outcome:
      "Increased mental health awareness, community dialogue, and support networks for individuals and families.",
  },
  {
    number: "04",
    title: "Cancer Mukt Bharat Abhiyan",
    launchDate: null,
    endDate: null,
    description:
      "A nationwide mission for cancer awareness, early screening, and timely referral to reduce the burden of cancer across India.",
    outcome:
      "Large-scale screenings conducted, early-stage cases detected, and increased awareness about cancer prevention.",
  },
  {
    number: "05",
    title: "Hamara Aspatal",
    launchDate: null,
    endDate: null,
    description:
      "A community-driven initiative to strengthen local healthcare facilities, improve access to treatment, and support health infrastructure at the grassroots.",
    outcome:
      "Better-equipped local health centres, improved patient care, and stronger community ownership of public health.",
  },
];

export default function HealthcarePage() {
  return (
    <>
      {/* Hero Section */}
      <ProgrammeHero
        title="Healthcare"
        subtitle="Preventive care, mental health support, and community wellness for all."
        image={images.hero}
      />

      {/* Team Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle
          align="center"
          // eyebrow="Our Team"
          title="Healthcare Team"
        />

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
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
                {/* Emoji fallback */}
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

                {/* Image layer */}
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
            title="Healthcare for Every Community"
          />

          <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
            {/* Left: Content */}
            <div className="space-y-5 text-gray-700">
              <p>
                We promote accessible healthcare, preventive awareness, and
                holistic well-being for every individual and community.
              </p>

              <p>
                The organization is led by eminent young scientists, leaders,
                and administrators who are committed to mitigating the
                challenges of socio-economic backwardness, environmental health
                hazards, and enhancing the capacity of local communities to be
                self-reliant.
              </p>

              <p>
                Khushi interventions are evidence-based, focusing on building
                Peace, Prosperity, and Resilience. Few of our popular programs
                in healthcare include Swasth Bachpan Se Swasth Bhavishya,
                community health camps, maternal and child health initiatives,
                preventive healthcare awareness programs, and capacity building
                for local health workers.
              </p>

              <p>
                We have also contributed to the development and consultations
                of national and state policies on health, as well as the
                preparation of manuals and guidelines globally for public
                health, disease prevention, and health system strengthening.
              </p>

              <p>
                The organization is led by eminent young scientists, leaders,
                and administrators who are committed to mitigating the
                challenges of socio-economically backward communities,
                environmental health hazards, and who are committed to
                improving access to quality healthcare, preventive health
                services, and enhancing the capacity of the local community to
                be self-reliant. Who are committed to mitigating health
                inequities, raising awareness about disease prevention, and
                enhancing the capacity of the local community to be
                self-reliant.
              </p>

              <p>
                Khushi interventions are evidence-based, focusing on building
                Peace, Prosperity, and Resilience. Few of our popular programs
                in healthcare are Swasth Bachpan Se Swasth Bhavishya,
                community health camps, maternal and child health initiatives,
                preventive healthcare awareness programs, and capacity building
                for local health workers.
              </p>

              <p>
                We have also contributed to the development and consultations
                of national and state policies on health, as well as the
                preparation of manuals and guidelines globally for public
                health, disease prevention, and health system strengthening.
              </p>
            </div>

            {/* Right: Sticky Healthcare Image */}
            <div className="lg:sticky lg:top-24 lg:self-start">
              <div className="relative h-80 w-full overflow-hidden rounded-2xl shadow-lg sm:h-96 lg:h-[32rem]">
                <Image
                  src={images.about}
                  alt="Healthcare programme"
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