import Image from "next/image";
import Link from "next/link";
import { Check, Heart } from "lucide-react";
import SectionTitle from "@/components/sections/SectionTitle";

const programmes = [
  {
    slug: "healthcare",
    title: "Healthcare",
    img: "/images/programme-health.jpg",
    desc: "We believe Healthcare is a fundamental right that nurtures not just the body, but the mind, soul and community as well. Diseases like Cancer and Communicable disease affects millions of lives, often going undiagnosed and undetected due to lack of awareness and access. Our comprehensive healthcare initiatives focus on Physical wellness through preventive health care and addressing environment health, Emotional well-being through mental health support and counseling, and Societal or community health.",
    points: [
      "Preventive care & medical Support",
      "Mental health support",
      "Community health programs",
      "Environmental health hazards",
    ],
  },
  {
    slug: "education",
    title: "Education",
    
    img: "/images/programme-education.jpg",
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
    desc: "Farming is the main source of earning in villages. We promote earth friendly and sustainable agricultural practices through natural and organic farming, use of bio-fertilizers, water saving methods, and soil care. We focus on techniques that not only increase yields but also protect the environment and ensure long-term productivity. We highly support seed preservation, water conservation, and community-based farming models that strengthen local food systems.",
    points: [
      "Natural farming",
      "Seed preservation",
      "Horticulture & floriculture",
      "Soil Conservation",
    ],
  },
  {
    slug: "livestock",
    title: "Livestock",
    img: "/images/programme-livestock.jpg",
    desc: "We recognize the immense ecological, economic, and cultural value of desi Gau in rural life. Our focus goes beyond animal care—we promote Gauvigyan Anusandhan to revive and integrate traditional knowledge systems that support health, agriculture, and sustainable living. Our central approach is the promotion of Panchgavya—a combination of five sacred products from the cow that are milk, curd, ghee, urine, and dung.",
    points: [
      "Gauvigyan Anusandhan",
      "Panchgavya Se Panchparivartan",
      "Protection & Conservation of native breeds",
    ],
  },
  {
    slug: "disaster",
    title: "Disaster",
    img: "/images/programme-disaster.jpg",
    desc: "Our dedicated team works tirelessly on the ground to provide emergency aid, including food, clean water, medical supplies, clothing, and temporary shelter. We also focus on long-term rehabilitation, helping families rebuild their lives and strengthening communities by enhancing its capacity building stability.",
    points: [
      "Emergency aid",
      "Long-term Rehabilitation & Restoration",
      "Community stability",
    ],
  },
  {
    slug: "sustainability",
    title: "Sustainability",
    img: "/gallery/gallery-91.jpeg",
    desc: "True impact is not just about immediate relief—it's about creating solutions that last. We focus on sustainable practices that protect the environment and ensure long-term productivity.",
    points: [
      "Sustainable practices",
      "Environmental protection",
      "Long-term productivity",
    ],
  },
];

const pptProgrammeCategories = [
  {
    title: "Disaster Risk Reduction",
    slug: "disaster",
    image: "/images/programme-ppt/drr-community.png",
    points: [
      "Participatory community planning",
      "Local leadership and resource assessment",
      "Relief, rehabilitation and preparedness",
    ],
  },
  {
    title: "Child Health & Education",
    slug: "healthcare",
    image: "/images/programme-ppt/swasth-bachpan.png",
    points: [
      "Swastha Bachpan Swastha Bhavishya",
      "Meaningful engagement and non-formal education",
      "Nutrition, hygiene and preventive care",
    ],
  },
  {
    title: "Homeless & Livelihood Support",
    slug: "livestock",
    image: "/images/programme-ppt/homeless-support.png",
    points: [
      "Temporary and intermediate shelter",
      "Apni Rasoi and community support",
      "Economic empowerment and mainstreaming",
    ],
  },
  {
    title: "Environmental Health",
    slug: "sustainability",
    image: "/images/programme-ppt/environment-health.png",
    points: [
      "Environmental health hazards screening",
      "Children's environmental awareness",
      "Waste reduction and sustainable development",
    ],
  },
  {
    title: "Education & Youth",
    slug: "education",
    image: "/images/programme-ppt/child-engagement.png",
    points: [
      "Peer educators and youth leadership",
      "Community sensitisation and non-formal learning",
      "Behaviour change through participation",
    ],
  },
  {
    title: "Rights, Policy & Research",
    slug: "education",
    image: "/images/programme-ppt/rights-advocacy.png",
    points: [
      "Awareness and advocacy for social rights",
      "Evidence-based research and surveys",
      "Policy consultation and community reporting",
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
        <div className="mx-auto max-w-7xl px-4 py-24 text-center text-white sm:px-6 lg:px-8 lg:py-32">
          <span className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] backdrop-blur-sm">
            What We Do
          </span>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Our Programme
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-white/85 sm:text-lg">
            At Khushi Centre for Rehabilitation &amp; Research, we design and
            implement programmes that inspire change, promote inclusion, and
            build resilience in communities.
          </p>
        </div>
      </section>

      {/* Programmes List */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="space-y-24">
          {programmes.map((p, i) => (
            <div
              key={p.slug}
              className={
                "grid items-center gap-10 lg:grid-cols-2 lg:gap-14 " +
                (i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : "")
              }
            >
              {/* Image */}
              <Link
                href={`/our-programme/${p.slug}`}
                className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-[0_10px_40px_-15px_rgba(0,0,0,0.15)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_25px_60px_-20px_rgba(0,0,0,0.25)]"
              >
                <Image
                  src={p.img}
                  alt={p.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </Link>

              {/* Content */}
              <div>
                <SectionTitle
                  align="left"
                  eyebrow={"Programme 0" + (i + 1)}
                  title={p.title}
                />

                <p className="hyphens-auto mt-4 text-base leading-relaxed text-gray-700 lg:text-justify">
                  {p.desc}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-3 text-sm text-gray-700 sm:grid-cols-2">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <Check aria-hidden="true" className="h-4 w-4 text-brand" />
                      <span className="hyphens-auto leading-relaxed">
                        {pt}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/our-programme/${p.slug}`}
                  className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
                >
                  Learn More
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-3.5 w-3.5 transition-transform hover:translate-x-1"
                  >
                    <path
                      d="M5 12h14M12 5l7 7-7 7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================
          Programme categories summarised from KCRR presentations
      ========================================================== */}
      <section className="bg-gray-50/60 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            align="center"
            eyebrow="Programme Categories"
            title="Our Work Across Communities"
          />
          <p className="mx-auto mt-4 max-w-3xl text-center text-base leading-relaxed text-gray-600">
            Khushi's work is organised by community need while education,
            participation and evidence connect every programme.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pptProgrammeCategories.map((category) => (
              <article
                key={category.title}
                className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <Link
                  href={`/our-programme/${category.slug}`}
                  className="group relative block aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-brand-light/40 via-white to-brand-light/70"
                >
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </Link>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900">
                    {category.title}
                  </h3>
                  <ul className="mt-4 space-y-2 text-sm text-gray-600">
                    {category.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-brand" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/our-programme/${category.slug}`}
                    className="mt-5 inline-flex text-sm font-semibold text-brand"
                  >
                    View Programme
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-brand-dark via-brand-dark to-brand/50">
        <div className="pointer-events-none absolute -top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-brand/30 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-4 py-16 text-center text-white sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold sm:text-2xl lg:text-3xl">
            Your small contribution can become someone&apos;s biggest hope
            <Heart aria-hidden="true" className="ml-2 inline h-4 w-4" />
          </h2>
          <p className="mt-3 text-sm text-white/85 sm:text-base">
            Support a programme and be part of the change.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="https://support.khushicentre.in/"
              className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-brand-dark shadow-lg transition hover:bg-white/90"
            >
              Support Us
            </Link>
            <Link
              href="/contact-us"
              className="rounded-full border-2 border-white/60 px-7 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
            >
              Get Involved
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
