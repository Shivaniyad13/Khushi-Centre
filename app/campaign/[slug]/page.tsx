import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { campaigns } from "@/data/campaigns";
import { siteConfig } from "@/data/site";

type Params = { slug: string };

export function generateStaticParams() {
  return campaigns.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const campaign = campaigns.find((c) => c.slug === slug);
  if (!campaign) return { title: "Campaign Not Found" };
  return {
    title: `${campaign.title} | ${siteConfig.name}`,
    description: campaign.shortDesc,
  };
}

export default async function CampaignDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const campaign = campaigns.find((c) => c.slug === slug);
  if (!campaign) notFound();

  const others = campaigns.filter((c) => c.slug !== slug).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-brand-dark">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand/30 to-brand-dark/80" />
        <div className="mx-auto max-w-7xl px-4 py-20 text-center text-white sm:px-6 lg:px-8 lg:py-28">
          {campaign.year && (
            <span className="mb-3 inline-block rounded-full bg-white/20 px-4 py-1 text-sm font-semibold">
              {campaign.year}
            </span>
          )}
          <h1 className="text-4xl font-bold sm:text-5xl">{campaign.title}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-white/90">
            {campaign.shortDesc}
          </p>
        </div>
      </section>

      {/* Body */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        {campaign.registrationLink && (
          <div className="mb-10 overflow-hidden rounded-2xl border border-rose-200 bg-rose-50 shadow-sm">
            <div className="relative aspect-[8/3] w-full">
              <Image
                src={campaign.image}
                alt={`${campaign.title} event banner with QR code for registration`}
                fill
                priority
                sizes="(max-width: 896px) 100vw, 896px"
                className="object-contain"
              />
            </div>
            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-semibold text-rose-900">
                Join us on {campaign.year} at the University of Delhi.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={campaign.registrationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center rounded-full bg-rose-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-rose-700"
                >
                  Register Now
                </a>
                {campaign.externalLink && (
                  <a
                    href={campaign.externalLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-2 rounded-full border border-rose-200 bg-white px-4 py-2 text-sm font-semibold text-rose-800 transition hover:bg-rose-100"
                  >
                    <Image
                      src="/images/campaigns/cmba.jpeg"
                      alt="Cancer Mukt Bharat Abhiyan logo"
                      width={36}
                      height={36}
                      className="h-9 w-9 rounded-full object-contain"
                    />
                    CMBA Website
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
        <p className="text-lg leading-relaxed text-gray-700">
          {campaign.description}
        </p>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link
            href="/donate-now"
            className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-brand-dark"
          >
            Support Us
          </Link>
          <Link
            href="/campaign"
            className="rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-800 transition hover:border-brand hover:text-brand"
          >
            ← All Campaigns
          </Link>
        </div>
      </section>

      {/* Related Campaigns */}
      <section className="border-t border-gray-100 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Explore other campaigns
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((c) => (
              <Link
                key={c.slug}
                href={`/campaign/${c.slug}`}
                className="group overflow-hidden rounded-lg border border-gray-100 bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-brand">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600">{c.shortDesc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}