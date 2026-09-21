import SectionTitle from "@/components/sections/SectionTitle";

export default function NewsPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-brand-dark">
        <div className="mx-auto max-w-7xl px-4 py-20 text-center text-white sm:px-6 lg:px-8 lg:py-28">
          <h1 className="text-4xl font-bold sm:text-5xl">News</h1>
          <p className="mx-auto mt-4 max-w-2xl text-white/90">
            Latest updates, press coverage, and announcements from Khushi Centre.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Updates"
          title="In the News"
          subtitle="Latest updates and press coverage."
        />
        <p className="mt-12 text-center text-gray-500">
          No news items yet. Coming soon...
        </p>
      </section>
    </>
  );
}