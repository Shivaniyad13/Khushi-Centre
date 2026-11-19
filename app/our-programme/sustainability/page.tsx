import Image from "next/image";
import Link from "next/link";
import SectionTitle from "@/components/sections/SectionTitle";
import ProgrammeHero from "@/components/sections/ProgrammeHero";
import { programmeTeams, leadership, teamMembers } from "@/data/team";

export const metadata = {
  title: "Sustainability | Khushi Centre",
  description:
    "Eco-friendly practices, renewable resources, and community-led actions for a greener, balanced planet.",
};

const images = {
  hero: "/gallery/gallery-91.jpeg",
  about: "/gallery/gallery-91.jpeg",
};

const sustainabilityHead = programmeTeams.find(
  (t) => t.slug === "sustainability"
);

// ✅ Head member = members[0] (name, role, education, image sab yahin se)
const headMember = sustainabilityHead?.members?.[0];

// Fallback: agar members[0] me name na ho toh leadership/teamMembers se match karo
const fallbackLeader = sustainabilityHead?.cover
  ? leadership.find((l) => l.image === sustainabilityHead.cover) ||
  teamMembers.find((t) => t.image === sustainabilityHead.cover)
  : null;

const headName = headMember?.name || fallbackLeader?.name || null;
const headRole = headMember?.role || fallbackLeader?.role || null;
const headEducation =
  headMember?.education || fallbackLeader?.education || null;
const headImage = headMember?.image || sustainabilityHead?.cover || null;

// ---------------- Impact Projects ----------------
// image: /images/campaigns/... folder se path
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
      title: "Mission Bharat",
      launchDate: null,
      endDate: "Ongoing",
      description:
        "To unite individuals, civil society organisations, educational institutions, research laboratories, industry, entrepreneurs, public institutions, and development partners into a citizen-led network that contributes collectively to India’s journey towards Viksit Bharat 2047.",
      outcome:
        "A developed, inclusive and prosperous Bharat where every citizen participates as a responsible, duty-driven partner in nation-building through innovation and Jan Bhagidari.Responsive, responsible and duty-driven citizenship — rooted in Rashtra Nirman, innovation, inclusive prosperity and meaningful public participation..",
      image: "/images/campaigns/mission-bharat.png ",
      link: "https://missionbharat.org/",
    },
    {
      number: "02",
      title: "Buy Back Environment",
      launchDate: "05/06/2012",
      endDate: "05/06/2014",
      description:
        "A dedicated environmental initiative focused on promoting responsible waste management, recycling, resource conservation, and community participation in creating a cleaner and healthier environment. The project encouraged people to return, reuse, and recycle waste materials while creating awareness about sustainable environmental practices.",
      outcome:
        "The initiative increased community awareness about recycling and responsible waste disposal, encouraged the recovery and reuse of recyclable materials, and promoted sustainable habits that contributed to a cleaner environment and better resource conservation.",
      image: "/images/campaigns/campaign-buy-back-environment.png",
      link: "/campaign/buy-back-environment-2012",
    },
    {
      number: "03",
      title: "Smiling Border",
      launchDate: null,
      endDate: null,
      description:
        "A unique initiative focused on sustainable development, environmental conservation, and community well-being in border regions.",
      outcome:
        "Fostered resilience, promoted eco-friendly practices, and improved quality of life in underserved border communities.",
      image: "/images/campaigns/campaign-smiling-borders.png",
      link: "/campaign/smiling-border",
    },
    {
      number: "04",
      title: "Bharat Against Corruption",
      launchDate: null,
      endDate: null,
      description:
        "An awareness and advocacy campaign encouraging transparency, accountability, and ethical practices for sustainable and equitable development.",
      outcome:
        "Increased public awareness, empowered communities to demand accountability, and promoted good governance at grassroots levels.",
      image: "/images/campaigns/campaign-anti-corruption.jpg",
      link: "",
    },
    {
      number: "05",
      title: "Sampoorn Bharat Yatra",
      launchDate: null,
      endDate: null,
      description:
        "A nationwide journey promoting sustainable living, environmental awareness, and community-led action across urban and rural India.",
      outcome:
        "Mobilised thousands of citizens, inspired green initiatives, and strengthened the movement for a cleaner, greener Bharat.",
      image: "/images/campaigns/campaign-sampoorn-bharat.jpg",
      link: "/campaign/sampoorn-bharat-yatra",
    },
    {
      number: "06",
      title: "Feed India Campaign",
      launchDate: null,
      endDate: null,
      description:
        "A food security initiative focused on addressing hunger and malnutrition by providing food supplies, organising community kitchens, and promoting sustainable food systems.",
      outcome:
        "Improved access to nutritious food, supported vulnerable communities, and promoted sustainable and community-led approaches to food security.",
      image: "/images/campaigns/campaign-feed-india.png",
      link: "/campaign/feed-india-campaign",
    },
  ];

export default function SustainabilityPage() {
  return (
    <>
      {/* ================= HERO ================= */}
      <ProgrammeHero
        title="Sustainability"
        subtitle="We champion eco-friendly practices, renewable resources, and community-led actions for a greener, balanced planet."
        image={images.hero}
      />

      {/* ================= ABOUT + PROGRAMME HEAD (combined) ================= */}
      <section className="bg-gray-50/60 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            align="center"
            eyebrow="About the Programme"
            title="Building a Sustainable Tomorrow"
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
                We promote sustainable development through eco-friendly
                practices, renewable resources, natural resource conservation,
                and community-led initiatives that support a greener and
                healthier environment.
              </p>

              <p className="hyphens-auto text-base leading-relaxed text-gray-700 lg:text-justify">
                Khushi is led by eminent young scientists, leaders, and
                administrators committed to addressing environmental
                challenges, raising awareness about climate change, and
                strengthening the capacity of local communities to adopt
                sustainable and self-reliant practices.
              </p>

              <p className="hyphens-auto text-base leading-relaxed text-gray-700 lg:text-justify">
                Our evidence-based interventions focus on building Peace,
                Prosperity, and Resilience through renewable energy adoption,
                water conservation, waste management and recycling, tree
                plantation, biodiversity conservation, climate awareness, and
                sustainable livelihood programs for youth and women.
              </p>

              <p className="hyphens-auto text-base leading-relaxed text-gray-700 lg:text-justify">
                We also contribute to consultations and the development of
                manuals and guidelines related to environmental protection,
                climate resilience, ecological restoration, and sustainable
                community development, helping communities reduce their
                environmental impact and adopt responsible lifestyles.
              </p>
            </div>

            {/* Right: Image */}
            <div className="w-full">
              <div className="relative h-80 w-full overflow-hidden rounded-2xl shadow-lg sm:h-96 lg:h-[32rem]">
                <Image
                  src={images.about}
                  alt="Sustainability programme"
                  fill
                  priority
                  className="object-cover"
                />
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
                {/* Left: Number + Campaign Image */}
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