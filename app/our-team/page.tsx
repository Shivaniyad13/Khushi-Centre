import Image from "next/image";
import Link from "next/link";
import SectionTitle from "@/components/sections/SectionTitle";
import CampaignBanner from "@/components/sections/CampaignBanner";
import { campaigns } from "@/data/campaigns";
import {
  patrons,
  leadership,
  teamMembers,
  programmeTeams,
  type ProgrammeTeam,
} from "@/data/team";

// ---------------- Person Card ----------------
function PersonCard({
  name,
  role,
  education,
  image,
}: {
  name: string;
  role?: string;
  education?: string;
  image?: string;
}) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-green-50 via-white to-brand/10">
        {image ? (
          <Image
            src={image}
            alt={name}
            fill
            sizes="(max-width: 768px) 100vw, 25vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-green-50 to-green-100">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-2/3 w-2/3 text-brand/70"
            >
              <path d="M12 12a5 5 0 100-10 5 5 0 000 10zm0 2c-4.42 0-8 2.24-8 5v1h16v-1c0-2.76-3.58-5-8-5z" />
            </svg>
          </div>
        )}
      </div>
      <div className="p-4 text-center">
        <h3 className="text-base font-bold text-gray-900">{name}</h3>

        {education && (
          <p className="mt-1 text-xs font-medium text-gray-600">{education}</p>
        )}

        {role && (
          <p className="mt-1 text-sm font-medium text-brand">{role}</p>
        )}
      </div>
    </div>
  );
}

// ---------------- Patron Card ----------------
function PatronCard({
  name,
  role,
  education,
}: {
  name: string;
  role?: string;
  education?: string;
}) {
  return (
    <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white px-5 py-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      <h3 className="text-base font-bold text-gray-900">{name}</h3>

      {education && (
        <p className="mt-1 text-xs font-medium text-gray-600">{education}</p>
      )}

      {role && <p className="mt-1 text-sm font-medium text-brand">{role}</p>}
    </div>
  );
}

// ---------------- Programme Team Card ----------------
function ProgrammeTeamCard({ programme }: { programme: ProgrammeTeam }) {
  const head = programme.members[0];
  const headImage = head?.image ?? programme.cover;
  const headName = head?.name;
  const headRole = head?.role;
  const headEducation = head?.education;
  const label = `${programme.title} Programme Head`;

  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <Link href={`/our-programme/${programme.slug}#team`} className="block">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-green-50 via-white to-brand/10">
          {headImage ? (
            <Image
              src={headImage}
              alt={headName || label}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-green-50 to-green-100">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-2/3 w-2/3 text-brand/70"
              >
                <path d="M12 12a5 5 0 100-10 5 5 0 000 10zm0 2c-4.42 0-8 2.24-8 5v1h16v-1c0-2.76-3.58-5-8-5z" />
              </svg>
            </div>
          )}

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

          {/* Top-right label — dark mode */}
          <span className="absolute right-3 top-3 rounded-full bg-black/75 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-md ring-1 ring-white/20 backdrop-blur-sm sm:text-[11px]">
            {label}
          </span>

          {/* Bottom content */}
          <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
            {headName && (
              <p className="text-sm font-bold leading-tight text-white sm:text-base">
                {headName}
              </p>
            )}

            {headEducation && (
              <p className="mt-0.5 text-[10px] font-medium leading-snug text-white/75 sm:text-[11px]">
                {headEducation}
              </p>
            )}

            {headRole && (
              <p className="mt-1 text-[11px] font-semibold leading-snug text-brand-light sm:text-xs">
                {headRole}
              </p>
            )}
          </div>
        </div>
      </Link>

      <div className="flex items-center justify-end p-4">
        <Link
          href={`/our-programme/${programme.slug}#team`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
        >
          Explore Program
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
        </Link>
      </div>
    </div>
  );
}

export default function OurTeamPage() {
  const cancerCampaign = campaigns.find(
    (campaign) => campaign.slug === "cancer-mukt-bharat-abhiyan"
  );

  return (
    <>
      {cancerCampaign && (
        <CampaignBanner
          campaign={{
            ...cancerCampaign,
            image: "/images/cancer-mukt-bharat-banner.png",
          }}
        />
      )}

      {/* ================= 1. PATRONS AND ADVISERS ================= */}
      <section className="bg-brand-light">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Guiding Lights"
            title="Meet Our Patrons and Advisors"
            subtitle="Visionaries whose guidance and support shape our journey."
          />

          <div className="mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {patrons.map((p, i) => (
              <PatronCard
                key={`patron-${i}-${p.name}`}
                name={p.name}
                role={p.role}
                education={p.education}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ================= 2. EXECUTIVE BOARD MEMBERS ================= */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Leadership"
          title="Executive Board Members"
          subtitle="Our dedicated team of passionate leaders and experts works together to inspire change and empower communities."
        />

        <div className="mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
          {leadership.map((l, i) => (
            <PersonCard
              key={`leader-${i}-${l.name}`}
              name={l.name}
              role={l.role}
              education={l.education}
              image={l.image}
            />
          ))}
        </div>
      </section>

      {/* ================= 3. PROGRAMME TEAMS ================= */}
      <section className="bg-brand-light">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Programme Teams"
            title="Teams Behind Our Programmes"
            subtitle="Dedicated teams working across healthcare, education, agriculture, livestock, disaster response and sustainability."
          />

          <div className="mx-auto mt-12 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {programmeTeams.map((programme) => (
              <ProgrammeTeamCard
                key={programme.slug}
                programme={programme}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ================= 4. Our CO-ORDINATORS ================= */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Our People"
          title="Our  Co-ordinators"
          subtitle="Meet the dedicated individuals who contribute their time, skills and efforts towards supporting the mission of Khushi Centre for Rehabilitation & Research."
        />

        <div className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((m, i) => (
            <PersonCard
              key={`staff-${i}-${m.name}`}
              name={m.name}
              role={m.role}
              education={m.education}
              image={m.image}
            />
          ))}
        </div>
      </section>
    </>
  );
}