import Image from "next/image";
import Link from "next/link";
import SectionTitle from "@/components/sections/SectionTitle";
import ProgrammeHero from "@/components/sections/ProgrammeHero";
import { programmeTeams, leadership, teamMembers } from "@/data/team";

export const metadata = {
  title: "Education | Khushi Centre",
  description:
    "Non-formal education, awareness campaigns, and life knowledge for communities.",
};

const educationHead = programmeTeams.find((t) => t.slug === "education");

// ✅ Head member = members[0] (name, role, education, image sab yahin se)
const headMember = educationHead?.members?.[0];

// Fallback: agar members[0] me name na ho toh leadership/teamMembers se match karo
const fallbackLeader = educationHead?.cover
  ? leadership.find((l) => l.image === educationHead.cover) ||
    teamMembers.find((t) => t.image === educationHead.cover)
  : null;

const headName = headMember?.name || fallbackLeader?.name || null;
const headRole = headMember?.role || fallbackLeader?.role || null;
const headEducation =
  headMember?.education || fallbackLeader?.education || null;
const headImage = headMember?.image || educationHead?.cover || null;

// ================= NEW: Campaign → Education mapping =================
const campaignEducationMap = [
  {
    name: "Green Ribbon Campaign",
    focus: "Mental Health Literacy",
    description:
      "Orientation sessions in schools, offices, families, and communities. Participants learn to identify early signs of emotional distress, practise simple coping techniques, and understand when and how to seek professional help.",
    icon: "🧠",
    tag: "Mental Well-being",
    image: "/images/campaigns/campaign-green-ribbon.avif",
  },
  {
    name: "Swasth Bachpan Swasth Bhavishya",
    focus: "Child Health & Hygiene Education",
    description:
      "Health camps and school workshops covering preventive care, nutrition awareness, and hygiene practices. Parents and teachers also receive guidance on emotional support and stress-free learning environments.",
    icon: "🌱",
    tag: "Child Health",
    image: "/images/programme-ppt/swasth-bachpan.png",
  },
  {
    name: "Buy Back Environment",
    focus: "Environmental Behaviour Change",
    description:
      "Community drives that encourage returning, reusing, and recycling waste materials. The goal is not just awareness but a shift in everyday habits — from disposal to conservation, from consumption to responsibility.",
    icon: "♻️",
    tag: "Environment",
    image: "/images/campaigns/campaign-buy-back-environment.png",
  },
  {
    name: "Cancer Mukt Bharat Abhiyan",
    focus: "Screening & Prevention Awareness",
    description:
      "A nationwide campaign promoting early cancer screening and timely referral. The educational component dispels myths, explains screening procedures, and normalises proactive health checks in communities.",
    icon: "🎗️",
    tag: "Healthcare",
    image: "/images/campaigns/campaign-breast-cancer.png",
  },
  {
    name: "Adolescent & Youth Engagement",
    focus: "Peer Education & Leadership",
    description:
      "Young people are trained not as beneficiaries but as messengers. They lead community projects, mentor peers, and become the trusted voice that formal campaigns often cannot reach.",
    icon: "🤝",
    tag: "Youth Empowerment",
    image: "/images/programme-ppt/child-engagement.png",
  },
  {
    name: "Disaster Risk Reduction",
    focus: "Resilience & Preparedness Education",
    description:
      "Khushi has contributed to global manuals on disaster risk reduction and climate change. Community-level education translates that expertise into practical preparedness, early-warning behaviour, and climate adaptation.",
    icon: "🛡️",
    tag: "Disaster Resilience",
    image: "/images/programme-ppt/drr-community.png",
  },
];

// ================= NEW: Educational approach pillars =================
const approachPillars = [
  {
    number: "01",
    title: "Non-formal, Not Classroom-Bound",
    description:
      "We don't build schools — we go where people already are: villages, schools, workplaces, and community centres. Through workshops, orientations, and interactive sessions, knowledge reaches people in the spaces they trust.",
  },
  
  {
    number: "02",
    title: "Behaviour Change First",
    description:
      "We don't measure success by how much people know, but by what they do differently. Every campaign has a clear behaviour goal — seeking help, washing hands, recycling waste, getting screened, preparing emergency kits.",
  },
  {
    number: "03",
    title: "Community as Classroom",
    description:
      "Local volunteers, youth, and mothers are not passive recipients but co-creators and messengers of knowledge. Our peer-education model makes information more likely to be trusted, accepted, and passed on.",
  },
  {
    number: "04",
    title: "Evidence-Based & Iterative",
    description:
      "Khushi's interventions are evidence-based and continuously refined. We track what is understood, what behaviour is adopted, and what needs to be explained differently — so each campaign educates better than the last.",
  },
];

export default function EducationPage() {
  return (
    <>
      {/* ================= HERO ================= */}
      <ProgrammeHero
        title="Education"
        subtitle="Education is not a separate programme — it is the thread that runs through every campaign we run. From mental health to child nutrition, from waste recycling to disaster preparedness, we use education to turn awareness into action."
        image="/images/programme-education.jpg"
      />

      {/* ================= ABOUT + PROGRAMME HEAD (combined) ================= */}
      <section className="bg-gray-50/60 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            align="center"
            eyebrow="About the Programme"
            title="Education for Lasting Change"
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

                  {/* NEW: one-line note */}
                  <p className="mt-2 text-xs italic leading-relaxed text-gray-500">
                    Leads the design of educational methodologies across all
                    campaigns — ensuring every intervention delivers knowledge,
                    not just services.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Content + Image */}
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

      {/* ================= NEW: Every Campaign is an Education Intervention ================= */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            align="center"
            eyebrow="How Campaigns Educate"
            title="Every Campaign is an Education Intervention"
          />

          <p className="mx-auto mt-4 max-w-3xl text-center text-base leading-relaxed text-gray-600">
             "education programme" in isolation —
            education is how every programme works. Across healthcare,
            sustainability, disaster resilience, and youth empowerment, each
            campaign carries a clear educational goal and a measurable
            behaviour change.
          </p>

          {/* Cards grid */}
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {campaignEducationMap.map((campaign) => (
              <div
                key={campaign.name}
                className="group flex flex-col rounded-2xl border border-gray-100 bg-gray-50/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-brand/30 hover:bg-white hover:shadow-lg"
              >
                {"image" in campaign && campaign.image && (
                  <div className="relative mb-5 aspect-[16/9] overflow-hidden rounded-xl bg-gradient-to-br from-brand-light/40 via-white to-brand-light/70">
                    <Image
                      src={campaign.image}
                      alt={campaign.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain p-2"
                    />
                  </div>
                )}
                {/* Icon + Tag */}
                <div className="flex items-center justify-between">
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-2xl shadow-sm ring-1 ring-gray-100"
                  >
                    {campaign.icon}
                  </span>
                  <span className="rounded-full bg-brand/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-brand">
                    {campaign.tag}
                  </span>
                </div>

                {/* Name + Focus */}
                <h3 className="mt-5 text-base font-bold leading-snug text-gray-900">
                  {campaign.name}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-brand">
                  {campaign.focus}
                </p>

                {/* Description */}
                <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">
                  {campaign.description}
                </p>
              </div>
            ))}
          </div>

          {/* Core message strip */}
          <div className="mt-12 rounded-2xl bg-brand/5 px-6 py-6 text-center ring-1 ring-brand/10 sm:px-10">
            <p className="text-base font-semibold text-gray-900 sm:text-lg">
              We don't have a separate "education programme" — education is how
              every programme works.
            </p>
            <p className="mx-auto mt-2 max-w-3xl text-sm leading-relaxed text-gray-600">
              Every workshop is a lesson in behaviour change. Every camp is a
              classroom. From mental health to waste recycling, from child
              nutrition to cancer screening, the common thread is: giving
              people the knowledge to make a different choice.
            </p>
          </div>
        </div>
      </section>

      {/* ================= NEW: Our Educational Approach ================= */}
      <section className="bg-gray-50/60 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            align="center"
            eyebrow="Our Approach"
            title="How We Educate"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {approachPillars.map((pillar) => (
              <div
                key={pillar.number}
                className="relative rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-7"
              >
                <span className="text-4xl font-black leading-none text-brand/15">
                  {pillar.number}
                </span>
                <h3 className="mt-3 text-lg font-bold text-gray-900">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= NEW: Impact in Numbers (optional but modern) ================= */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            align="center"
            eyebrow="Reach"
            title="Education That Reaches People Where They Are"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: "Green Ribbon",
                value: "Schools, offices, families, and communities reached with mental health orientation.",
              },
              {
                label: "Swasth Bachpan",
                value: "Thousands of children and parents reached through health camps, nutrition support, and preventive care.",
              },
              {
                label: "Cancer Mukt Bharat",
                value: "Large-scale screening drives with early-stage detection and community awareness on prevention.",
              },
              {
                label: "Buy Back Environment",
                value: "Improved community awareness of recycling, reuse, and responsible waste disposal.",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-gray-100 bg-gray-50/60 p-6 text-center"
              >
                <p className="text-xs font-bold uppercase tracking-widest text-brand">
                  {item.label}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
          Help us put education at the heart of every campaign.
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-gray-600">
          Your support makes the next workshop, the next screening camp, and
          the next mental health orientation possible.
        </p>
        <Link
          href="https://support.khushicentre.in/"
          className="mt-6 inline-block rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-brand-dark"
        >
          Support this Programme
        </Link>
      </section>
    </>
  );
}