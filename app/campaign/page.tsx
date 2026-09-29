import Link from "next/link";
import Image from "next/image";
import SectionTitle from "@/components/sections/SectionTitle";
import { campaigns } from "@/data/campaigns";

export default function CampaignPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative isolate overflow-hidden bg-brand-dark">
        <div className="absolute inset-0 -z-10 h-full w-full bg-brand-dark" />
        <div className="mx-auto max-w-7xl px-4 py-20 text-center text-white sm:px-6 lg:px-8 lg:py-28">
          <h1 className="text-4xl font-bold sm:text-5xl">Campaigns</h1>
          <p className="mx-auto mt-4 max-w-2xl text-white/90">
            At Khushi Centre for Rehabilitation & Research, we design and
            implement campaigns that inspire change, promote inclusion, and
            build resilience in communities.
          </p>
        </div>
      </section>

      {/* Campaigns Grid */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle
          align="center"
          eyebrow="Our Campaigns"
          title="Join a Campaign"
          subtitle="Your small contribution can become someone's biggest hope."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {campaigns.map((c) => (
            <Link
              key={c.slug}
              href={c.externalLink || `/campaign/${c.slug}`}
              {...(c.externalLink
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="group flex flex-col overflow-hidden rounded-lg border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg"
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-gray-100">
                <Image
                  src={c.image}
                  alt={c.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {c.externalLink && (
                  <span className="absolute right-2 top-2 rounded-full bg-white/95 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-brand shadow-sm">
                    External
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-4">
                {c.year && (
                  <span className="mb-1.5 inline-block w-fit rounded-full bg-brand/10 px-2.5 py-0.5 text-[10px] font-semibold text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                    {c.year}
                  </span>
                )}
                <h3 className="text-sm font-bold text-gray-900 transition-colors group-hover:text-brand sm:text-base">
                  {c.title}
                </h3>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-gray-600 line-clamp-2 sm:text-sm">
                  {c.shortDesc}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand transition-colors group-hover:text-brand-dark sm:text-sm">
                  Read More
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
                </span>
              </div>
            </Link>
          ))}
        </div>             
      </section>                                             

      {/* Donate CTA */}
      <section className="bg-gray-50">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Your small contribution can become someone&apos;s biggest hope ❤️
          </h2>
          <p className="mt-4 text-gray-600">
            Please scan the QR Code and donate as per your ability.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/donate-now"
              className="rounded-full bg-brand px-8 py-4 text-sm font-semibold text-white shadow-md transition hover:bg-brand-dark"
            >
              Support Us
            </Link>
            <Link
              href="/contact-us"
              className="rounded-full border-2 border-brand px-8 py-4 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"
            >
              Get Involved
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}