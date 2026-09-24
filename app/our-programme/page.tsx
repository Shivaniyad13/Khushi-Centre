import Image from "next/image";
import SectionTitle from "@/components/sections/SectionTitle";

const programmes = [
  {
    slug: "healthcare",
    title: "Healthcare",
    img: "/images/programme-education.jpg",
    desc: "We believe Healthcare is a fundamental right that nurtures not just the body, but the mind, soul and community as well. Diseases like Cancer and Communicable disease affects millions of lives, often going undiagnosed and undetected due to lack of awareness and access. Our comprehensive healthcare initiatives focus on Physical wellness through preventive health care and   addressing environment health , Emotional well-being through mental health support and counseling, and Societal or community health",
    points: [
      "Preventive care & medical Support",
      "Mental health support",
      "Community health programs",
      "Environmental health hazards"
    ],
  },
  {
    slug: "education",
    title: "Education",
    
    img: "/images/programme-health.jpg",
    desc: "Timely intervention is a powerful tool not just in health, but in preventing the environmental health hazards that threatens the communities. We believe that education is the foundation for lasting change—when people are informed, they make better decisions, not only for their health but for their families, neighborhoods, and futures. That's why we prioritize community education by non-formal education, training and sensitizing communities about environment health hazards that goes beyond illness.",
    points: [
      "Non-formal education",
      "Awareness campaigns",
      "Life knowledge covering hygiene, nutrition, mental well-being",
    ],
  },
  {
    slug: "agriculture",
    title: "Agriculture",
    img: "/images/programme-agriculture.jpg",
    desc: "Farming is the main source of earning in villages. We promote earth friendly and sustainable agricultural practices through natural  and organic farming, use of bio-fertilizers, water saving methods, and soil care. We focus on  techniques that not only increase yields but also protect the environment and ensure long-term productivity. We highly support seed preservation, water conservation, and community-based farming models that strengthen local food systems.",
    points: ["Natural farming", "Seed preservation", "Horticulture & floriculture","Soil Conservation"],
  },
  {
    slug: "livestock",
    title: "Livestock",
    img: "/images/programme-livestock.jpg",
    desc: "We recognize the immense ecological, economic, and cultural value of desi Gau in rural life. Our focus goes beyond animal care—we promote Gauvigyan Anusandhan to revive and integrate traditional knowledge systems that support health, agriculture, and sustainable living. Our central approach is the promotion of Panchgavya—a combination of five sacred products from the cow that are milk, curd, ghee, urine, and dung.",
    points: [
      "Gauvigyan Anusandhan",
      "Panchgavya Se Panchparivartan",
      "Protection  & Conservation of native breeds",
    ],
  },
  {
    slug: "disaster",
    title: "Disaster",
    img: "/images/programme-disaster.jpg",
    desc: "Our dedicated team works tirelessly on the ground to provide emergency aid, including food, clean water, medical supplies, clothing, and temporary shelter. We also focus on long-term rehabilitation, helping families rebuild their lives  and strenthing communities by enhancing its capacity building  stability.",
    points: [
      "Emergency aid",
      "Long-term Rehabilitation & Restoration ",
      "Community stability",
    ],
  },
  {
    slug: "sustainability",
    title: "Sustainability",
    img: "/images/programme-sustainability.jpg",
    desc: "True impact is not just about immediate relief—it's about creating solutions that last. We focus on sustainable practices that protect the environment and ensure long-term productivity.",
    points: [
      "Sustainable practices",
      "Environmental protection",
      "Long-term productivity",
    ],
  },
];

export default function ProgrammePage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative isolate overflow-hidden bg-brand-dark">
        <div className="absolute inset-0 -z-10 h-full w-full">
          <Image
            src="/images/programme-banner.jpg"
            alt="Programme Banner"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-brand-dark/60" />
        </div>
        <div className="mx-auto max-w-7xl px-4 py-20 text-center text-white sm:px-6 lg:px-8 lg:py-28">
          <h1 className="text-4xl font-bold sm:text-5xl">Our Programme</h1>
          <p className="mx-auto mt-4 max-w-2xl text-white/90">
            At Khushi Centre for Rehabilitation & Research, we design and
            implement programmes that inspire change, promote inclusion, and
            build resilience in communities.
          </p>
        </div>
      </section>

      {/* Programmes List */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="space-y-24">
          {programmes.map((p, i) => (
            <div
              key={p.slug}
              className={
                "grid items-center gap-12 lg:grid-cols-2 " +
                (i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : "")
              }
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
                <Image
                  src={p.img}
                  alt={p.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              <div>
                <SectionTitle
                  align="left"
                  eyebrow={"Programme 0" + (i + 1)}
                  title={p.title}
                />
                <p className="mt-4 text-gray-700">{p.desc}</p>
                <ul className="mt-6 grid grid-cols-1 gap-3 text-sm text-gray-700 sm:grid-cols-2">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-2">
                      <span className="text-brand">✔</span> {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}