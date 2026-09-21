import SectionTitle from "@/components/sections/SectionTitle";

export default function VideoGalleryPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-brand-dark">
        <div className="mx-auto max-w-7xl px-4 py-20 text-center text-white sm:px-6 lg:px-8 lg:py-28">
          <h1 className="text-4xl font-bold sm:text-5xl">Video Gallery</h1>
          <p className="mx-auto mt-4 max-w-2xl text-white/90">
            Watch our stories of change — initiatives, campaigns, and voices
            from the communities we serve.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Videos"
          title="Stories in Motion"
          subtitle="Real impact captured on camera."
        />
        <p className="mt-12 text-center text-gray-500">
          Videos coming soon...
        </p>
      </section>
    </>
  );
}