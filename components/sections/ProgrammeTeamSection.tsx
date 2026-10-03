import Image from "next/image";
import SectionTitle from "@/components/sections/SectionTitle";
import { programmeTeams } from "@/data/team";

export default function ProgrammeTeamSection({ slug }: { slug: string }) {
  const team = programmeTeams.find((t) => t.slug === slug);

  if (!team) return null;

  return (
    <section
      id="team"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionTitle
        eyebrow="Our Team"
        title={`${team.title} Team`}
        subtitle={`Meet the people working behind our ${team.title} programme.`}
      />

      {team.members.length > 0 ? (
        <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.members.map((member, i) => (
            <div
              key={`${team.slug}-${i}-${member.name}`}
              className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-green-50 via-white to-brand/10">
                {member.image ? (
                  <Image
                    src={member.image}
                    alt={member.name}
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
              </div>

              <div className="p-4 text-center">
                <h3 className="text-base font-bold text-gray-900">
                  {member.name}
                </h3>
                {member.role && (
                  <p className="mt-1 text-sm font-medium text-brand">
                    {member.role}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-10 text-center text-gray-500">
          Team members will be updated soon.
        </p>
      )}
    </section>
  );
}