import Image from "next/image";
import Link from "next/link";
import SectionTitle from "@/components/sections/SectionTitle";
import ProgrammeHero from "@/components/sections/ProgrammeHero";

export const metadata = {
  title: "Sustainability | Khushi Centre",
  description:
    "Eco-friendly practices, renewable resources, and community-led actions for a greener, balanced planet.",
};

const teamMembers = [
  {
    name: "Saket Mani Trivedi",
    image: "/images/team/1.png",
  },
  {
    name: "Mukta Sharma",
    image: "/images/team/10.png",
  },
   {
    name: "Raj Kapoor",
    image: "/images/team/12.png",
  },
  {
    name: "Sumit Kumar",
    image: "/images/team/member-1.jpg",
  },
  {
    name: "Adv. Kadam Khaib",
    image: "/images/team/head-livestock.jpg",
  },
  {
    name: "Anand Acharya",
    image: "/images/team/member-3.jpg",
  },
];

const impactProjects = [

  {
    number: "01",
    title: "Buy Back Environment",
    launchDate: "05/06/2012",
    endDate: "05/06/2014",
    description:
      "A dedicated environmental initiative focused on promoting responsible waste management, recycling, resource conservation, and community participation in creating a cleaner and healthier environment. The project encouraged people to return, reuse, and recycle waste materials while creating awareness about sustainable environmental practices.",
    outcome:
      "The initiative increased community awareness about recycling and responsible waste disposal, encouraged the recovery and reuse of recyclable materials, and promoted sustainable habits that contributed to a cleaner environment and better resource conservation.",
  },
  {
    number: "02",
    title: "Smiling Border",
    launchDate: null,
    endDate: null,
    description:
      "A unique initiative focused on sustainable development, environmental conservation, and community well-being in border regions.",
    outcome:
      "Fostered resilience, promoted eco-friendly practices, and improved quality of life in underserved border communities.",
  },
  {
    number: "03",
    title: "Bharat Against Corruption",
    launchDate: null,
    endDate: null,
    description:
      "An awareness and advocacy campaign encouraging transparency, accountability, and ethical practices for sustainable and equitable development.",
    outcome:
      "Increased public awareness, empowered communities to demand accountability, and promoted good governance at grassroots levels.",
  },
  {
    number: "04",
    title: "Sampoorn Bharat Yatra",
    launchDate: null,
    endDate: null,
    description:
      "A nationwide journey promoting sustainable living, environmental awareness, and community-led action across urban and rural India.",
    outcome:
      "Mobilised thousands of citizens, inspired green initiatives, and strengthened the movement for a cleaner, greener Bharat.",
  },
  {
    number: "05",
    title: "Mission Bharat",
    launchDate: null,
    endDate: "Ongoing",
    description:
      "Mission Bharat is a community grievance redressal initiative that enables citizens to raise complaints and report local issues through a structured platform, connecting them with the concerned government authorities for timely action and resolution.",
    outcome:
      "Improved access to grievance redressal, strengthened citizen-government communication, and supported faster resolution of community issues through direct coordination with relevant authorities.",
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
},

];

export default function SustainabilityPage() {
  return (
    <>
      {/* Hero Section */}
      <ProgrammeHero
        title="Sustainability"
        subtitle="We champion eco-friendly practices, renewable resources, and community-led actions for a greener, balanced planet."
        image="/images/programme-sustainability.jpg"
      />

      {/* Team Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle
          align="center"
          // eyebrow="Our Team"
          title="Sustainability Team"
        />

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {teamMembers.map((member) => (
            <div
              key={member.name}
              className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition hover:shadow-md"
            >
              <div className="relative h-40 w-full overflow-hidden bg-gradient-to-br from-brand/10 to-brand/20">
                {/* Emoji fallback layer (always rendered underneath) */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <span className="text-6xl leading-none">👤</span>
                </div>

                {/* Image layer (CSS background — fails silently if 404) */}
                {member.image ? (
                  <div
                    role="img"
                    aria-label={member.name}
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: `url("${member.image}")` }}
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
            title="Building a Sustainable Tomorrow"
          />

          <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
            {/* Left: Content */}

            <div className="space-y-5 text-gray-700">
              <p>
                We promote sustainable development through eco-friendly practices,
                renewable resources, natural resource conservation, and community-led
                initiatives that support a greener and healthier environment.
              </p>

              <p>
                Khushi is led by eminent young scientists, leaders, and administrators
                committed to addressing environmental challenges, raising awareness about
                climate change, and strengthening the capacity of local communities to
                adopt sustainable and self-reliant practices.
              </p>

              <p>
                Our evidence-based interventions focus on building Peace, Prosperity, and
                Resilience through renewable energy adoption, water conservation, waste
                management and recycling, tree plantation, biodiversity conservation,
                climate awareness, and sustainable livelihood programs for youth and
                women.
              </p>

              <p>
                We also contribute to consultations and the development of manuals and
                guidelines related to environmental protection, climate resilience,
                ecological restoration, and sustainable community development, helping
                communities reduce their environmental impact and adopt responsible
                lifestyles.
              </p>
            </div>

            {/* Right: Sticky Sustainability Image */}
            <div className="lg:sticky lg:top-24 lg:self-start">
              <div className="relative h-80 w-full overflow-hidden rounded-2xl shadow-lg sm:h-96 lg:h-[32rem]">
                <Image
                  src="/gallery/gallery-91.jpeg"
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