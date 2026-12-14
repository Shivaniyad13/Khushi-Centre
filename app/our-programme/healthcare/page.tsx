import Image from "next/image";
import Link from "next/link";
import SectionTitle from "@/components/sections/SectionTitle";
import ProgrammeHero from "@/components/sections/ProgrammeHero";
import { programmeTeams, leadership, teamMembers } from "@/data/team";

export const metadata = {
  title: "Healthcare | Khushi Centre",
  description:
    "Preventive care, mental health support, and community wellness programmes.",
};

const images = {
  hero: "/images/programme-health.jpg",
  about: "/images/programme-health.jpg",
};

const healthcareHead = programmeTeams.find((t) => t.slug === "healthcare");
const headMember = healthcareHead?.members?.[0];

const fallbackLeader = healthcareHead?.cover
  ? leadership.find((l) => l.image === healthcareHead.cover) ||
  teamMembers.find((t) => t.image === healthcareHead.cover)
  : null;

const headName = headMember?.name || fallbackLeader?.name || null;
const headRole = headMember?.role || fallbackLeader?.role || null;
const headEducation =
  headMember?.education || fallbackLeader?.education || null;
const headImage = headMember?.image || healthcareHead?.cover || null;

const impactProjects = [
  {
    number: "01",
    title: "Cancer Mukt Bharat Abhiyan",
    launchDate: null,
    endDate: null,
    description:
      "A nationwide mission for cancer awareness, early screening, and timely referral to reduce the burden of cancer across India.",
    outcome:
      "Large-scale screenings conducted, early-stage cases detected, and increased awareness about cancer prevention.",
    image: "/images/campaigns/campaign-breast-cancer.png",
    link: "https://cmba.in/",
  },
  {
    number: "02",
    title: "Swasth Bachpan Swasth Bhavishya Abhiyan",
    launchDate: "5/06/2008",
    endDate: "20/08/2013",
    description:
      "A flagship initiative focused on child health, nutrition, immunisation, and early-stage development to build a healthier future for every child.",
    outcome:
      "Thousands of children covered through growth monitoring, nutrition support, and preventive healthcare interventions.",
    image: "/gallery/gallery-145.jpg",
    link: "",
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
    image: "/images/campaigns/campaign-green-ribbon.avif",
    link: "",
  },
  {
    number: "04",
    title:
      "Meaningful Engagement and Health Cares Support Program for Old Age",
    launchDate: "24/04/2008",
    endDate: "20/08/2012",
    description:
      "Providing accessible preventive care, health check-ups, awareness drives, and essential healthcare services to underserved communities.",
    outcome:
      "Improved health outcomes, early detection of diseases, and enhanced community awareness about preventive healthcare.",
    image: "/images/healthcare-projects/meaningful-engagement-for-seniors.png",
    link: "",
  },
  {
    number: "05",
    title: "Hamara Aspatal",
    launchDate: "2008",
    endDate: "2013",
    description:
      "A community-driven initiative to strengthen local healthcare facilities, improve access to treatment, and support health infrastructure at the grassroots.",
    outcome:
      "Better-equipped local health centres, improved patient care, and stronger community ownership of public health.",
    image:
      "/images/healthcare-projects/hamara-aspatal-community-healthcare.png",
    link: "",
  },
  {
    number: "06",
    title: "Environment Health Hazards Screening Camp",
    launchDate: "12/08/2008",
    endDate: "12/08/2010",
    description:
      "A community-focused initiative aimed at identifying and creating awareness about health hazards caused by environmental factors such as air pollution, contaminated water, poor sanitation, chemical exposure, and unsafe surroundings. The project promoted early screening, preventive healthcare practices, and awareness about maintaining a healthier environment.",
    outcome:
      "Health screening and awareness activities helped identify potential environment-related health risks, educated communities about preventive measures, and encouraged safer sanitation, hygiene, and environmental practices to reduce exposure to health hazards.",
    image:
      "/images/healthcare-projects/environment-health-screening-camp.png",
    link: "",
  },
];

export default function HealthcarePage() {
  return (
    <>
      <ProgrammeHero
        title="Healthcare"
        subtitle="Preventive care, mental health support, and community wellness for all."
        image={images.hero}
      />

      <section className="bg-gray-50/60 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            align="center"
            eyebrow="About the Programme"
            title="Healthcare for all"
          />

          {headImage && (
            <div className="mx-auto mt-10 max-w-3xl">
              <div className="flex flex-col items-center gap-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:flex-row sm:gap-6 sm:p-6">
                <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-2xl border border-gray-100 sm:h-28 sm:w-28">
                  <Image
                    src={headImage}
                    alt={headName || "Programme Head"}
                    fill
                    sizes="112px"
                    className="object-cover object-top"
                  />
                </div>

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

          <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="space-y-5">
              <p className="hyphens-auto text-base leading-relaxed text-gray-700 lg:text-justify">
                We promote accessible healthcare, preventive awareness, and
                holistic well-being for every individual, with a focus on
                underserved and socio-economically backward communities.
              </p>

              <p className="hyphens-auto text-base leading-relaxed text-gray-700 lg:text-justify">
                The organization is led by eminent doctors, healthcare
                professionals, young scientists, leaders, and administrators
                committed to improving access to quality healthcare, addressing
                environmental health hazards, reducing health inequities, and
                strengthening the capacity of local communities to become
                self-reliant.
              </p>

              <p className="hyphens-auto text-base leading-relaxed text-gray-700 lg:text-justify">
                Khushi interventions are evidence-based and focused on building
                Peace, Prosperity, and Resilience. Our healthcare programs
                include Swasth Bachpan Se Swasth Bhavishya, community health
                camps, maternal and child health initiatives, preventive
                healthcare awareness, and capacity building for local health
                workers.
              </p>

              <p className="hyphens-auto text-base leading-relaxed text-gray-700 lg:text-justify">
                We have also contributed to national and state health policy
                development, consultations, and the preparation of manuals and
                guidelines related to public health, disease prevention, and
                health system strengthening.
              </p>
            </div>

            <div className="w-full">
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

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle
          align="center"
          eyebrow="Our Work"
          title="See Our Impact Projects"
        />

        <div className="mt-14 space-y-8">
          {impactProjects.map((project) => (
            <div
              key={project.number}
              className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:shadow-md sm:p-8"
            >
              <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[180px_1fr] lg:gap-10">
                <div className="flex flex-col items-center gap-4">
                  <span className="text-5xl font-bold text-brand/30">
                    {project.number}
                  </span>

                  {project.image && (
                    <div className="relative h-40 w-40 overflow-hidden rounded-2xl border border-gray-100 bg-gradient-to-br from-brand/5 via-white to-brand/10 sm:h-44 sm:w-44">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="176px"
                        className="object-contain object-center p-2 transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {project.title}
                  </h3>

                  {(project.launchDate || project.endDate) && (
                    <div className="flex flex-wrap gap-3 text-xs font-medium">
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

                  <p className="hyphens-auto text-base leading-relaxed text-gray-700 lg:text-justify">
                    {project.description}
                  </p>

                  <div className="rounded-xl border border-gray-100 bg-gray-50/60 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                      What Happened
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-gray-800">
                      {project.outcome}
                    </p>
                  </div>

                  {project.link && (
                    <Link
                      href={project.link}
                      target={
                        project.link.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        project.link.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
                    >
                      Know More
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                      >
                        <path
                          d="M5 12h14M12 5l7 7-7 7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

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