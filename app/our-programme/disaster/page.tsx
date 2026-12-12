import Image from "next/image";
import Link from "next/link";
import SectionTitle from "@/components/sections/SectionTitle";
import ProgrammeHero from "@/components/sections/ProgrammeHero";
import { programmeTeams, leadership, teamMembers } from "@/data/team";

export const metadata = {
  title: "Disaster | Khushi Centre",
  description:
    "Emergency aid, disaster preparedness, and long-term rehabilitation for resilient communities.",
};

const disasterHead = programmeTeams.find((t) => t.slug === "disaster");

// ✅ Head member = members[0] (name, role, education, image sab yahin se)
const headMember = disasterHead?.members?.[0];

// Fallback: agar members[0] me name na ho toh leadership/teamMembers se match karo
const fallbackLeader = disasterHead?.cover
  ? leadership.find((l) => l.image === disasterHead.cover) ||
  teamMembers.find((t) => t.image === disasterHead.cover)
  : null;

const headName = headMember?.name || fallbackLeader?.name || null;
const headRole = headMember?.role || fallbackLeader?.role || null;
const headEducation =
  headMember?.education || fallbackLeader?.education || null;
const headImage = headMember?.image || disasterHead?.cover || null;

// ---------------- Impact Projects ----------------
// image: campaigns folder se path (optional)
// link: external ya internal link (optional)
const impactProjects: {
  number: string;
  title: string;
  launchDate: string | null;
  endDate: string | null;
  description: string;
  outcome: string;
  image?: string;
  link?: string;
}[] = [
    {
      number: "01",
      title: "Kosi Challenge",
      launchDate: "18/08/2008",
      endDate: "20/08/2010",
      description:
        "A dedicated disaster response and rehabilitation initiative focused on the Kosi river region, providing emergency relief, flood preparedness, and long-term community resilience.",
      outcome:
        "Strengthened disaster preparedness, provided timely relief during floods, and supported rehabilitation of affected communities in the Kosi belt.",
      // image: "/images/campaigns/campaign-kosi-challenge.png",
      // link: "/campaign/kosi-challenge-2008",
      image: "/images/programme-ppt/kosi-challenge.png",
    },
    {
      number: "02",
      title: "Koshi Flood Relief and Rehabilitation",
      launchDate: "2008",
      endDate: null,
      description:
        "Following the Koshi floods, Khushi worked with affected families through local leadership, relief support and a participatory rehabilitation approach.",
      outcome:
        "The intervention helped neglected communities participate in education, livelihoods and local social and political decisions, with vulnerable families brought into the response process.",
      image: "/images/programme-ppt/koshi-relief.png",
    },
    {
      number: "03",
      title: "Uttarakashi Community Recovery",
      launchDate: null,
      endDate: null,
      description:
        "In Uttarakashi, community strengths and traditional knowledge were identified while women and girls were supported through village-level training and local problem-solving.",
      outcome:
        "The programme strengthened links with frontline government staff and district administration, encouraged participation from non-resident villagers and connected local needs with public support.",
      image: "/images/programme-ppt/drr-community.png",
    },
    {
      number: "04",
      title: "Sikkim Earthquake Rehabilitation",
      launchDate: "2011",
      endDate: null,
      description:
        "A focused rehabilitation effort brought together local representatives, administrators, civil society and young people in North and East Sikkim.",
      outcome:
        "The work concentrated on children, adolescents and youth, including community programmes addressing emotional well-being and reducing suicide risk.",
    },
  ];

export default function DisasterPage() {
  return (
    <>
      {/* ================= HERO ================= */}
      <ProgrammeHero
        title="Disaster"
        subtitle="We strengthen community resilience through preparedness, response, and recovery programs during disasters and crises."
        image="/images/programme-disaster.jpg"
      />

      {/* ================= ABOUT + PROGRAMME HEAD (combined) ================= */}
      <section className="bg-gray-50/60 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            align="center"
            eyebrow="About the Programme"
            title="Disaster Response & Community Resilience"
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
                We strengthen community resilience through disaster
                preparedness, emergency response, and recovery programs,
                helping communities better prepare for and recover from natural
                and man-made disasters.
              </p>

              <p className="hyphens-auto text-base leading-relaxed text-gray-700 lg:text-justify">
                Khushi is led by eminent young scientists, leaders, and
                administrators committed to addressing socio-economic
                challenges, environmental hazards, and strengthening the
                capacity of local communities to become self-reliant and
                resilient.
              </p>

              <p className="hyphens-auto text-base leading-relaxed text-gray-700 lg:text-justify">
                Our evidence-based interventions focus on building Peace,
                Prosperity, and Resilience through community disaster
                preparedness workshops, early warning systems, relief and
                rehabilitation initiatives, resilience training, and capacity
                development for local disaster response teams.
              </p>

              <p className="hyphens-auto text-base leading-relaxed text-gray-700 lg:text-justify">
                We also contribute to national and state-level consultations
                and the development of manuals and guidelines related to
                disaster risk reduction and climate resilience, supporting
                communities in reducing disaster risks and strengthening local
                emergency response capacities.
              </p>
            </div>

            {/* Right: Programme Video */}
            <div className="w-full">
              <div className="relative h-80 w-full overflow-hidden rounded-2xl shadow-lg sm:h-96 lg:h-[32rem]">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster="/images/programme-disaster.jpg"
                  aria-label="Khushi Centre disaster programme promo video"
                  className="h-full w-full bg-black object-contain"
                >
                  <source
                    src="https://res.cloudinary.com/cmqbtzgw/video/upload/v1797076065/Khushi_Centre_Promo_Video_Hindi_Final.mp4"
                    type="video/mp4"
                  />
                  Your browser does not support HTML video.
                </video>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= IMPACT PROJECTS ================= */}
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
              className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:shadow-md sm:p-8"
            >
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-[180px_1fr]">
                {/* Left: Logo / Image */}
                <div className="flex flex-col items-center gap-4">
                  <span className="text-5xl font-bold text-brand/30">
                    {project.number}
                  </span>

                  {project.image && (
                    <div className="relative h-28 w-28 overflow-hidden rounded-2xl border border-gray-100 bg-gradient-to-br from-brand/5 via-white to-brand/10 sm:h-32 sm:w-32">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="128px"
                        className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}
                </div>

                {/* Right: Content */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {project.title}
                  </h3>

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

                  {/* Link button */}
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
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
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