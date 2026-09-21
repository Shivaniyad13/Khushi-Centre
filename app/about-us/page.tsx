import Image from "next/image";
import SectionTitle from "@/components/sections/SectionTitle";

export default function AboutPage() {
  return (
    <>
      {/* ===== Banner: container height follows image aspect ratio ===== */}
      <section className="relative isolate w-full bg-brand-dark">
        <Image
          src="/images/about-banner.jpg"
          alt="About Khushi Centre banner"
          width={1920}
          height={600}
          priority
          sizes="100vw"
          className="block h-auto w-full"
        />
        {/* Dark overlay so text is readable */}
        <div className="absolute inset-0 bg-brand-dark/50" />
        {/* Centered text on top of the image */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="mx-auto max-w-7xl px-4 text-center text-white sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold sm:text-5xl">About us</h1>
            <p className="mx-auto mt-4 max-w-3xl text-white/90">
              We empower communities through education, innovation, and action
              to build a sustainable, inclusive, and healthier future.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionTitle
              align="left"
              eyebrow="Who We Are"
              title="A Trust Since 2006"
              subtitle="The organization led by eminent young scientist, leaders and administrators who committed to mitigate the challenges of socio-economically backwardness, environmental health hazard, and enhancing the capacity for making the local community self-reliant."
            />
            <p className="mt-6 text-gray-700">
              Khushi interventions are evidence based focusing on building
              Peace, Prosperity and Resilience. Few of our popular programs are
              buy back environment, green ribbon campaign, Swasth Bachpan Swasth
              Bhavishya Abhiyan, meaningful engagement programs for adolescents
              and youth, smiling borders and Sampoorn Bharat Yatra.
            </p>
            <p className="mt-4 text-gray-700">
              We have also contributed in the development and consultations of
              national and state policy on health, as well as the manual
              globally for disaster risk reduction and climate change.
            </p>
          </div>

          {/* ===== Team image: container fits the image ===== */}
          <div className="w-full">
            <Image
              src="/images/about-team.jpg"
              alt="Khushi Centre team"
              width={1200}
              height={900}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="block h-auto w-full rounded-2xl"
            />
          </div>
        </div>
      </section>

      <section className="bg-brand-light">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Our Foundation" title="Vision & Mission" />
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <h3 className="text-xl font-semibold text-brand">Our Vision</h3>
              <p className="mt-3 text-gray-600">
                To create an inclusive, sustainable, and self-reliant society
                where every individual — regardless of background — thrives in
                harmony with a healthy environment. We envision a future where
                communities are empowered, policies are people-centered, and
                collective action drives a greener, healthier, and more
                equitable India.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <h3 className="text-xl font-semibold text-brand">Our Mission</h3>
              <p className="mt-3 text-gray-600">
                At Khushi Centre for Rehabilitation & Research, our mission is
                to build a just, inclusive, and sustainable society where every
                individual has the opportunity to live with dignity, good
                health, and purpose. We are dedicated to empowering communities
                to overcome socio-economic challenges, enhance environmental
                awareness, and achieve self-reliance through innovation,
                education, and collective action.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Our Work"
          title="Programs & Initiatives"
          subtitle="A few of our popular programmes that create real, lasting change."
        />
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {[
            {
              t: "Buy Back Environment",
              d: "Promoting sustainability, awareness, and practical solutions for environmental conservation.",
            },
            {
              t: "Green Ribbon Campaign",
              d: "For mental health awareness and orientation across communities.",
            },
            {
              t: "Swasth Bachpan Swasth Bhavishya Abhiyan",
              d: "A nationwide campaign dedicated to ensuring that every child enjoys a healthy childhood and a brighter future.",
            },
            {
              t: "Smiling Borders",
              d: "Promoting awareness about India's international borders and fostering peaceful coexistence among border communities.",
            },
            {
              t: "Sampoorn Bharat Yatra",
              d: "A national integration and development initiative dedicated to strengthening the spirit of unity, peace, prosperity, and resilience across India.",
            },
            {
              t: "Adolescent & Youth Engagement",
              d: "Meaningful engagement programs for adolescents and youth to become agents of change.",
            },
          ].map((m) => (
            <div key={m.t} className="rounded-2xl border border-gray-100 p-8">
              <h3 className="text-lg font-semibold text-gray-900">{m.t}</h3>
              <p className="mt-2 text-sm text-gray-600">{m.d}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}