import Link from "next/link";
import Image from "next/image";
import SectionTitle from "@/components/sections/SectionTitle";
import HeroSlider from "@/components/sections/HeroSlider";
import LatestGallery from "@/components/sections/LatestGallery";
import { useState, useEffect, useRef } from 'react';
import {
    X
} from 'lucide-react';





// ─── Page Load Popup ──────────────────────────────────────────────
    const [showPopup, setShowPopup] = useState(false)

    // Popup har page load par show karo (thoda delay ke saath)
    useEffect(() => {
        const timer = setTimeout(() => setShowPopup(true), 400)
        return () => clearTimeout(timer)
    }, [])

    // Popup open ho to background scroll band
    useEffect(() => {
        if (showPopup) {
            document.body.style.overflow = 'hidden'
        }
    }, [showPopup])

    const closePopup = () => {
        setShowPopup(false)
        document.body.style.overflow = 'auto'
    }








const faqs = [
  {
    q: "What is Khushi Centre for Rehabilitation & Research?",
    a: "Khushi Centre is a Delhi-based trust founded in 2006 and registered in 2008. We work on healthcare, education, agriculture, livestock, disaster relief, and sustainability to build a self-reliant and inclusive society.",
  },
  {
    q: "How can I donate to Khushi Centre?",
    a: "You can donate through our Support Us page using UPI, bank transfer, or the online donation form. Every contribution is used transparently and is tax-deductible.",
  },
  {
    q: "Is my donation eligible for tax exemption?",
    a: "Yes. All donations made to Khushi Centre are eligible for tax deduction under Section 80G of the Income Tax Act. A receipt will be shared with you after your contribution.",
  },
  {
    q: "Can I volunteer with Khushi Centre?",
    a: "Absolutely. We welcome volunteers for our programmes in healthcare, education, agriculture, and community outreach. Reach out through our Contact page and our team will get in touch.",
  },
  {
    q: "How do I get in touch with Khushi Centre?",
    a: "You can reach us through the Contact page, call us at +91-9217396124, email admin@khushicentre.in, or message us on WhatsApp. We usually respond within 24 hours.",
  },
  {
    q: "How can I stay updated about your work?",
    a: "Follow us on our social media channels and visit the Our Programme and About Us pages regularly for the latest updates, stories, and impact reports.",
  },
  {
    q: "Can I choose which programme my donation supports?",
    a: "Yes. On the Support Us page you can select the campaign you'd like to contribute to, or leave it to us to allocate where it's needed most.",
  },
];

export default function HomePage() {
  return (
    <>







{showPopup && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
                    onClick={closePopup}
                >
                    <div
                        className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <button
                            onClick={closePopup}
                            aria-label="Close popup"
                            className="absolute right-3 top-3 z-10 rounded-full bg-white/90 p-2 text-gray-800 shadow-md transition hover:bg-white hover:text-black"
                        >
                            <X className="h-5 w-5" />
                        </button>

                        <img
                            src="/popup.png"
                            alt="Popup"
                            className="max-h-[85vh] w-full object-contain"
                        />
                    </div>
                </div>
            )}








      {/* TOP BANNER — sits directly below the navbar */}
      <HeroSlider />

      {/* TAGLINE STRIP — Premium */}
      <section className="relative overflow-hidden bg-gradient-to-r from-brand via-brand-dark to-brand text-white">
        {/* soft glow orbs */}
        <div className="pointer-events-none absolute -left-20 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-white/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-white/20 blur-3xl" />

        {/* shimmer sweep */}
        <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent animate-shimmer" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-center gap-3 px-4 py-5 text-center sm:flex-row sm:gap-5 sm:px-6 lg:px-8">
          <p className="group cursor-default text-base font-bold tracking-[0.15em] uppercase sm:text-lg transition-all duration-500 hover:tracking-[0.25em] hover:text-white">
            Every Smile Is Precious
          </p>

          <span className="hidden h-1.5 w-1.5 rounded-full bg-white/70 shadow-[0_0_10px_rgba(255,255,255,0.9)] sm:block animate-pulse" />

          <p className="text-sm font-medium text-white/90 sm:text-base transition-colors duration-300 hover:text-white">
            Serving Communities Since 2008
          </p>

          <span className="hidden h-1.5 w-1.5 rounded-full bg-white/70 shadow-[0_0_10px_rgba(255,255,255,0.9)] sm:block animate-pulse" />

          <p className="relative inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-sm font-semibold backdrop-blur-md shadow-[0_0_20px_rgba(255,255,255,0.15)] transition-all duration-500 hover:bg-white hover:text-brand hover:shadow-[0_0_35px_rgba(255,255,255,0.6)] hover:scale-105">
            <span className="h-2 w-2 rounded-full bg-white transition-colors duration-500 group-hover:bg-brand" />
            18 Years of Impact · 2008–2026
          </p>
        </div>

        {/* bottom light border */}
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
      </section>

      {/* FROM CHALLENGE TO CHANGE */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand">
              Welcome to Khushi Centre for Rehabilitation &amp; Research
            </p>

            <h1 className="text-2xl font-bold leading-snug text-gray-900 sm:text-3xl">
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
                Support Us
              </Link>
              <Link
                href="/about-us"
                className="rounded-full border-2 border-brand px-7 py-3.5 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"
              >
                Know More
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
              className="object-contain"
            />
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl order-2 lg:order-1">
            <Image
              src="/images/approach-2.jpeg"
              alt="Our approach"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain"
            />
          </div>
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
              { t: "Livestock", d: "We recognize the immense ecological, economic, and cultural value of desi Gay in rural life. Our focus goes beyond animal care.", img: "/gallery/gallery-17.jpg" },
              { t: "Disaster", d: "Our dedicated team works tirelessly on the ground to provide emergency aid, including food, clean water, medical supplies, clothing, and temporary shelter.", img: "programme-disaster.jpg" },
              { t: "Sustainability", d: "True impact is not just about immediate relief—it's about creating solutions that last.", img: "programme-sustainability.jpg" },
            ].map((prog) => (
              <div key={prog.t} className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:shadow-lg">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={prog.img.startsWith("/") ? prog.img : `/images/${prog.img}`}
                    alt={prog.t}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain"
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

      {/* LATEST GALLERY SECTION */}
      <LatestGallery />

      {/* TESTIMONIAL VIDEOS */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-gray-50 via-white to-brand-light/40 py-24 sm:py-28">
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
              { id: "9IyJvtg-MCg", name: "Abhinav sharma", role: "Healthcare Beneficiary" },
              { id: "DCaGkGo4N0s", name: "Nandani Bhojraj", role: "Education Programme" },
              { id: "03uD076ZF0E", name: "Saket mani Trivedi", role: "Founder & Managing Trustee" },
              { id: "wC5FzkCgBL8", name: "Renu Kulshrestha", role: "Executive Director " },
              { id: "1nJXjqTa8jk", name: "Mukta Sharma", role: "Livestock Programme" },
            ].map((t, i) => (
              <div
                key={i}
                className={`group relative overflow-hidden rounded-2xl bg-black shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl lg:col-span-2 ${i === 3 ? "lg:col-start-2" : ""}`}
              >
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
            Support Us
          </Link>
        </div>
      </section>

      {/* =========================
          FAQ SECTION
      ========================== */}
      <section className="bg-gradient-to-b from-white via-gray-50 to-white py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="FAQ"
            title="Frequently Asked Questions"
            subtitle="Quick answers about Khushi Centre, our programmes, donations, and how you can get involved."
          />

          <div className="mt-12 space-y-4">
            {faqs.map((item, i) => (
              <details
                key={i}
                className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md open:shadow-md"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left">
                  <span className="text-base font-semibold text-gray-900 sm:text-lg">
                    {item.q}
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand transition group-open:rotate-45">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4"
                    >
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
                  {item.a}
                </p>
              </details>
            ))}
          </div>

          <div className="mt-10 rounded-2xl bg-brand-light p-6 text-center">
            <p className="text-sm text-gray-700">
              Still have a question? Visit our{" "}
              <Link href="/contact-us" className="font-semibold text-brand hover:underline">
                Contact page
              </Link>{" "}
              or write to us at{" "}
              <a href="mailto:admin@khushicentre.in" className="font-semibold text-brand hover:underline">
                admin@khushicentre.in
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}