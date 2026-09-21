import Link from "next/link";
import Image from "next/image";
import SectionTitle from "@/components/sections/SectionTitle";
import HeroSlider from "@/components/sections/HeroSlider";

export default function HomePage() {
  return (
    <>
      {/* TOP BANNER — sits directly below the navbar */}
        <HeroSlider />

      {/* FROM CHALLENGE TO CHANGE — two-column layout with image on the right */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand">
              Welcome to Khushi Centre for Rehabilitation &amp; Research
            </p>
            <h1 className="text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
              From Challenge to Change — Creating a Sustainable, Self-Reliant Future
            </h1>
            <p className="mt-5 max-w-2xl text-gray-700">
              Khushi Centre for Rehabilitation &amp; Research is a Delhi‑based trust founded in 2006 and registered in 2008. The organization led by eminent young scientist, leaders and administrators who committed to mitigate the challenges of socio-economically backwardness, environmental health hazard, and enhancing the capacity for making the local community self-reliant.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/donate-now"
                className="rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-brand-dark"
              >
                Donate Now
              </Link>
              <Link
                href="/about-us"
                className="rounded-full border-2 border-brand px-7 py-3.5 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"
              >
                Know More About Us
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="/images/approach-1.jpg"
              alt="Our approach"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-fill"
            />
          </div>
        </div>
      </section>

      {/* APPROACH — image after info on mobile, image left on desktop */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Image: order 2 on mobile, order 1 on desktop */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl order-2 lg:order-1">
            <Image
              src="/images/approach-2.jpeg"
              alt="Our approach"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-fill"
            />
          </div>
          {/* Text: order 1 on mobile, order 2 on desktop */}
          <div className="order-1 lg:order-2">
            <SectionTitle
              align="left"
              eyebrow="Our Approach"
              title="Bringing Change at All Levels"
              subtitle="Khushi's initiatives are evidence-based and guided by a holistic vision of Peace, Prosperity, and Resilience. We work closely with local communities, government institutions, and development partners to bring meaningful change at the grassroots level."
            />
            <p className="mt-6 text-gray-700">
              Our approach combines research, capacity building, and community engagement to ensure that every intervention leads to measurable and lasting impact.
            </p>
          </div>
        </div>
      </section>

      {/* PROGRAMMES */}
      <section className="bg-brand-light">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="What We Do"
            title="Empowering Communities through Our Programs, Interventions and Community Outreach"
          />
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              { t: "Healthcare", d: "We believe Healthcare is a fundamental right that nurtures not just the body, but the mind, soul and community as well.", img: "programme-health.jpg" },
              { t: "Education", d: "Timely intervention is a powerful tool not just in health, but in preventing the environmental health hazards that threatens the communities.", img: "programme-education.jpg" },
              { t: "Agriculture", d: "Farming is the main source of earning in villages. We promote eco-friendly and sustainable agricultural practices through natural farming.", img: "programme-agriculture.jpg" },
              { t: "Livestock", d: "We recognize the immense ecological, economic, and cultural value of desi Gay in rural life. Our focus goes beyond animal care.", img: "programme-livestock.jpg" },
              { t: "Disaster", d: "Our dedicated team works tirelessly on the ground to provide emergency aid, including food, clean water, medical supplies, clothing, and temporary shelter.", img: "programme-disaster.jpg" },
              { t: "Sustainability", d: "True impact is not just about immediate relief—it's about creating solutions that last.", img: "programme-sustainability.jpg" },
            ].map((prog) => (
              <div key={prog.t} className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:shadow-lg">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={`/images/${prog.img}`}
                    alt={prog.t}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-fill"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900">{prog.t}</h3>
                  <p className="mt-2 text-sm text-gray-600">{prog.d}</p>
                  <Link href="/our-programme" className="mt-4 inline-flex text-sm font-semibold text-brand hover:underline">
                    Learn more →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL VIDEOS */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-gray-50 via-white to-brand-light/40 py-24 sm:py-28">
        {/* Decorative blobs */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brand/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-brand/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Testimonials"
            title="Voices of Change"
            subtitle="Real stories from the communities we serve — in their own words."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {[
              {
                id: "9IyJvtg-MCg",
                name: "Abhinav sharma",
                role: "Healthcare Beneficiary",
              },
              {
                id: "DCaGkGo4N0s",
                name: "Nandani Bhojraj",
                role: "Education Programme",
              },
              {
                id: "03uD076ZF0E",
                name: "Saket mani Trivedi",
                role: "Founder & Managing Trustee",
              },
              {
                id: "wC5FzkCgBL8",
                name: "Renu Kulshrestha",
                role: "Executive Director ",
              },
              {
                id: "1nJXjqTa8jk",
                name: "Mukta Sharma",
                role: "Livestock Programme",
              },
            ].map((t, i) => (
              <div
                key={i}
                className={`group relative overflow-hidden rounded-2xl bg-black shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl lg:col-span-2 ${i === 3 ? "lg:col-start-2" : ""}`}
              >
                {/* YouTube iframe — direct embed */}
                <div className="relative aspect-video w-full overflow-hidden">
                  <iframe
                    src={`https://www.youtube.com/embed/${t.id}?rel=0`}
                    title={t.name}
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                    className="h-full w-full"
                  />
                </div>

                {/* Info bar */}
                <div className="border-t border-white/10 p-5 text-white">
                  <p className="text-xs font-medium uppercase tracking-wider text-brand-light">
                    {t.role}
                  </p>
                  <h3 className="mt-1 text-lg font-bold leading-tight">{t.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DONATE CTA */}
      <section className="bg-brand">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center text-white sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">Your Small Contribution Creates Big Change</h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/90">
            Every rupee you donate goes directly towards empowering someone's life. Join hands with us.
          </p>
          <Link href="/donate-now" className="mt-8 inline-flex rounded-full bg-white px-8 py-4 text-sm font-bold text-brand shadow-lg transition hover:bg-brand-light">
            Donate Now
          </Link>
        </div>
      </section>
    </>
  );
}