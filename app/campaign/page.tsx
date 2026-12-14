import Link from "next/link";
import Image from "next/image";
import { Heart } from "lucide-react";
import SectionTitle from "@/components/sections/SectionTitle";
import { campaigns } from "@/data/campaigns";

export default function CampaignPage() {
  const ongoingCampaigns = campaigns.filter((c) => c.status === "ongoing");
  const pastCampaigns = campaigns.filter((c) => c.status === "past");

  return (
    <>
      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-brand-dark via-brand-dark to-brand/50">
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-brand/30 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-24 text-center text-white sm:px-6 lg:px-8 lg:py-32">
          <span className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] backdrop-blur-sm">
            Our Initiatives
          </span>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Campaigns
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base text-white/85 sm:text-lg">
            At Khushi Centre for Rehabilitation &amp; Research, we design and
            implement campaigns that inspire change, promote inclusion, and
            build resilience in communities.
          </p>
        </div>
      </section>

      {/* =========================================================
          ONGOING CAMPAIGNS
      ========================================================= */}
      <section className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <SectionTitle
          align="center"
          eyebrow="Live Now"
          title="Ongoing Campaigns"
          subtitle="Campaigns currently running and those beginning next — join the movement today."
        />

        {/* =======================================================
            FEATURED FIRST CAMPAIGN
        ======================================================= */}
        {ongoingCampaigns[0] && (
          <article className="group mt-14 overflow-hidden rounded-3xl border border-rose-200 bg-white shadow-[0_10px_40px_-15px_rgba(0,0,0,0.15)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_25px_60px_-20px_rgba(0,0,0,0.25)]">
            <Link
              href={ongoingCampaigns[0].registrationLink || `/campaign/${ongoingCampaigns[0].slug}`}
              target={ongoingCampaigns[0].registrationLink ? "_blank" : undefined}
              rel={ongoingCampaigns[0].registrationLink ? "noopener noreferrer" : undefined}
              aria-label={`Register for ${ongoingCampaigns[0].title}`}
              className="relative block aspect-[8/3] w-full overflow-hidden bg-rose-50"
            >
              <Image
                src={
                  ongoingCampaigns[0].slug === "cancer-mukt-bharat-abhiyan"
                    ? "/images/cancer-mukt-bharat-banner.png"
                    : ongoingCampaigns[0].image
                }
                alt={`${ongoingCampaigns[0].title} event banner. Scan the QR code or select Register Now to sign up.`}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-contain transition-transform duration-700 group-hover:scale-[1.02]"
              />
              <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-700 shadow-sm">
                Featured · Register by QR
              </span>
            </Link>

            {/* CONTENT */}
            <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div>
                {ongoingCampaigns[0].year && (
                  <span className="mb-3 inline-block w-fit rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700">
                    {ongoingCampaigns[0].year}
                  </span>
                )}

                <h3 className="text-2xl font-bold leading-tight text-gray-900 transition-colors group-hover:text-rose-700 sm:text-3xl">
                  {ongoingCampaigns[0].title}
                </h3>

                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-gray-600 sm:text-base">
                  {ongoingCampaigns[0].shortDesc}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                {ongoingCampaigns[0].registrationLink && (
                  <a
                    href="https://www.instagram.com/cancermuktbharatabhiyan/?hl=en"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 rounded-full border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-800 transition hover:border-rose-300 hover:text-rose-700"
                  >
                    <Image
                      src="/images/campaigns/cmba.jpeg"
                      alt="Cancer Mukt Bharat Abhiyan logo"
                      width={40}
                      height={40}
                      className="h-10 w-10 rounded-full object-contain"
                    />
                    Follow CMBA
                  </a>
                )}
                {ongoingCampaigns[0].externalLink && (
                  <a
                    href={ongoingCampaigns[0].externalLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 rounded-full border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-800 transition hover:border-rose-300 hover:text-rose-700"
                  >
                    <Image
                      src="/images/campaigns/cmba.jpeg"
                      alt="Cancer Mukt Bharat Abhiyan logo"
                      width={40}
                      height={40}
                      className="h-10 w-10 rounded-full object-contain"
                    />
                    Visit CMBA Website
                  </a>
                )}
                <a
                  href="https://www.youtube.com/watch?v=bVP0N-j_TOU&t=3419s"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-800 transition hover:border-brand hover:text-brand"
                >
                  Watch YouTube Live
                </a>
              </div>
            </div>
          </article>
        )}

        {/* =======================================================
            REMAINING ONGOING CAMPAIGNS
        ======================================================= */}
        {ongoingCampaigns.length > 1 && (
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            {ongoingCampaigns.slice(1).map((c) => (
              <Link
                key={c.slug}
                href={c.externalLink || `/campaign/${c.slug}`}
                {...(c.externalLink
                  ? {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  }
                  : {})}
                className="group flex flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-[0_10px_40px_-15px_rgba(0,0,0,0.12)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_25px_60px_-20px_rgba(0,0,0,0.22)]"
              >
                {/* IMAGE */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
                  <Image
                    src={c.image}
                    alt={c.title}
                    fill
                    unoptimized={c.slug === "viksit-bharat-mission"}
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-contain p-4 transition-transform duration-700 group-hover:scale-105 sm:p-6"
                  />

                  {/* Ongoing Badge */}
                  <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand shadow-sm backdrop-blur">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />

                      <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                    </span>

                    Ongoing
                  </span>

                  {/* External Badge */}
                  {c.externalLink && (
                    <span className="absolute right-5 top-5 rounded-full bg-brand/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white shadow-sm backdrop-blur">
                      External
                    </span>
                  )}
                </div>

                {/* CONTENT */}
                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  {c.year && (
                    <span className="mb-2 inline-block w-fit rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                      {c.year}
                    </span>
                  )}

                  <h3 className="text-lg font-bold text-gray-900 transition-colors group-hover:text-brand sm:text-xl">
                    {c.title}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">
                    {c.shortDesc}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                    Read More

                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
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
        )}
      </section>

      {/* =========================================================
          PAST CAMPAIGNS
      ========================================================= */}
      <section className="border-t border-gray-100 bg-gradient-to-b from-gray-50 to-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <SectionTitle
            align="center"
            eyebrow="Milestones"
            title="Past Campaigns"
            subtitle="A look back at the movements we've built together over the years."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pastCampaigns.map((c) => (
              <Link
                key={c.slug}
                href={c.externalLink || `/campaign/${c.slug}`}
                {...(c.externalLink
                  ? {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  }
                  : {})}
                className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-brand/30 hover:shadow-xl"
              >
                {/* IMAGE */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
                  <Image
                    src={c.image}
                    alt={c.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain p-4 transition-transform duration-700 group-hover:scale-105 sm:p-6"
                  />

                  {/* Year */}
                  {c.year && (
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-gray-700 shadow-sm backdrop-blur">
                      {c.year}
                    </span>
                  )}

                  {/* External */}
                  {c.externalLink && (
                    <span className="absolute right-4 top-4 rounded-full bg-brand/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white shadow-sm backdrop-blur">
                      External
                    </span>
                  )}
                </div>

                {/* CONTENT */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-base font-bold text-gray-900 transition-colors group-hover:text-brand sm:text-lg">
                    {c.title}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600 line-clamp-2">
                    {c.shortDesc}
                  </p>

                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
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
        </div>
      </section>

      {/* =========================================================
          DONATE CTA
      ========================================================= */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-brand-dark via-brand-dark to-brand/50">
        <div className="pointer-events-none absolute -top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-brand/30 blur-3xl" />

        <div className="relative mx-auto max-w-4xl px-4 py-20 text-center text-white sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold sm:text-3xl lg:text-4xl">
            Your small contribution can become someone&apos;s biggest hope
            <Heart aria-hidden="true" className="ml-2 inline h-4 w-4" />
          </h2>

          <p className="mt-4 text-white/85">
            Please scan the QR Code and donate as per your ability.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="https://support.khushicentre.in/"
              className="rounded-full bg-white px-8 py-4 text-sm font-semibold text-brand-dark shadow-lg transition hover:bg-white/90"
            >
              Support Us
            </Link>

            <Link
              href="/contact-us"
              className="rounded-full border-2 border-white/60 px-8 py-4 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
            >
              Get Involved
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}