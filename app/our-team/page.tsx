import Image from "next/image";
import SectionTitle from "@/components/sections/SectionTitle";
import { leadership, teamMembers } from "@/data/team";

export default function OurTeamPage() {
  return (
    <>
   

      {/* Leadership */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Leadership"
          title="Meet Our Leadership"
          subtitle="Our dedicated team of passionate leaders and experts works together to inspire change and empower communities."
        />

        <div className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {leadership.map((l) => (
            <div
              key={l.name}
              className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* 👇 aspect-[4/3] se height kam */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
                <Image
                  src={l.image}
                  alt={l.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4 text-center">
                <h3 className="text-base font-bold text-gray-900">{l.name}</h3>
                <p className="mt-1 text-sm font-medium text-brand">{l.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Team Members */}
      <section className="bg-brand-light">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Our People"
            title="Our Team Members"
            subtitle="Meet the dedicated individuals who contribute their time, skills and efforts towards supporting the mission of Khushi Centre for Rehabilitation & Research."
          />

          <div className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((m) => (
              <div
                key={m.name}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
                  <Image
                    src={m.image}
                    alt={m.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 text-center">
                  <h3 className="text-base font-bold text-gray-900">{m.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}