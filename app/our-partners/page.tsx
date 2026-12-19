import PartnerForm from "./PartnerForm";
import { apiUrl } from "@/lib/api";

type Partner = {
  id: string;
  name: string;
  website: string | null;
  description: string | null;
  logoUrl: string;
};

async function getPartners() {
  try {
    const backendUrl =
      process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/+$/, "") ||
      process.env.BACKEND_URL?.trim().replace(/\/+$/, "") ||
      "http://localhost:5000";
    const res = await fetch(`${backendUrl}/api/partners`, { cache: "no-store" });
    if (!res.ok) throw new Error(`Partner API returned ${res.status}`);
    return { partners: (await res.json()) as Partner[], error: false };
  } catch {
    console.error("Unable to load approved partners.");
    return { partners: [] as Partner[], error: true };
  }
}

export const metadata = {
  title: "Our Partners | Khushi Centre",
  description: "Partner with Khushi Centre for Rehabilitation & Research",
};

export default async function OurPartnersPage() {
  const { partners, error } = await getPartners();

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-r from-emerald-700 to-teal-600 py-20 text-white">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <h1 className="text-4xl font-extrabold md:text-5xl">Our Partners</h1>
          <p className="mt-4 text-lg text-emerald-50">
            Organisations and individuals who walk with us in our mission.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-16">
        {/* Partners grid */}
        <section>
          <h2 className="mb-8 text-2xl font-bold text-gray-900">
            Our Verified Partners
          </h2>

          {error ? (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-12 text-center text-rose-700">
              Partner list is temporarily unavailable. Please try again later.
            </div>
          ) : partners.length === 0 ? (
            <div className="rounded-xl border border-dashed border-gray-300 bg-white p-12 text-center">
              <p className="text-gray-500">
                No partners to display yet. Be the first to partner with us!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {partners.map((p) => (
                <a
                  key={p.id}
                  href={p.website || "#"}
                  target={p.website ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex flex-col items-center rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-lg"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={apiUrl(p.logoUrl)}
                    alt={p.name}
                    className="mb-4 h-24 w-24 rounded-lg object-contain"
                  />
                  <h3 className="text-center text-lg font-bold text-gray-900 group-hover:text-emerald-700">
                    {p.name}
                  </h3>
                  {p.description && (
                    <p className="mt-2 text-center text-sm text-gray-600 line-clamp-2">
                      {p.description}
                    </p>
                  )}
                  {p.website && (
                    <span className="mt-3 text-xs font-medium text-emerald-600 group-hover:underline">
                      Visit website →
                    </span>
                  )}
                </a>
              ))}
            </div>
          )}
        </section>

        {/* Form */}
        <section className="mt-20 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm md:p-12">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold text-gray-900">
              Become a Partner
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Fill the form below. Our team will review and contact you soon.
            </p>
          </div>
          <div className="mx-auto mt-8 max-w-2xl">
            <PartnerForm />
          </div>
        </section>
      </div>
    </main>
  );
}