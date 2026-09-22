// import ImagePlaceholder from "@/components/sections/ImagePlaceholder";

export default function ContactPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-brand-dark">
        {/* <ImagePlaceholder label="contact-banner.jpg (1920x600)" className="absolute inset-0 -z-10 h-full w-full rounded-none border-0 bg-brand-dark" /> */}
        <div className="mx-auto max-w-7xl px-4 py-20 text-center text-white sm:px-6 lg:px-8 lg:py-28">
          <h1 className="text-4xl font-bold sm:text-5xl">Contact Us</h1>
          <p className="mx-auto mt-4 max-w-2xl text-white/90">We'd love to hear from you — whether it's a question, an idea, or a helping hand.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">Get in Touch</h2>
            <p className="mt-3 text-gray-600">Reach out through any of the channels below, or fill the form and we'll get back to you within 24 hours.</p>
            <ul className="mt-8 space-y-5 text-gray-700">
              <li className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand">📍</span>

                <div><p className="font-semibold">Office Address</p><p className="text-sm text-gray-600"> GRS India Group, B-14, Sector 64, Noida, Uttar Pradesh 201309</p></div>
              
              </li>

              <li className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand">📍</span>

                <div><p className="font-semibold">Registered Address</p><p className="text-sm text-gray-600"> 65/4/2, Sant Kirandass Ashram, Jaunti, Kanjhawala–Qutubgarh Road, New Delhi – 110081, India</p></div>
              
              </li>
              

              <li className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand">📞</span>
                <div><p className="font-semibold">Phone</p><p className="text-sm text-gray-600">+91-9217396124</p></div>
              </li>
              <li className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand">✉️</span>
                <div><p className="font-semibold">Email</p><p className="text-sm text-gray-600">admin@khushicentre.in</p></div>
              </li>
              <li className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand">💬</span>
                <div><p className="font-semibold">WhatsApp</p><p className="text-sm text-gray-600">+91-9217396124</p></div>
              </li>
            </ul>
            {/* <ImagePlaceholder label="contact-map.jpg (Google Map embed)" className="mt-8 aspect-[16/9]" /> */}
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900">Send us a Message</h2>
            <form className="mt-6 space-y-5">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">Full Name</label>
                <input type="text" className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20" placeholder="Your name" />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">Email</label>
                <input type="email" className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20" placeholder="you@example.com" />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">Phone</label>
                <input type="tel" className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20" placeholder="+91-9217396124" />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">Message</label>
                <textarea rows={5} className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20" placeholder="Write your message..." />
              </div>
              <button type="submit" className="w-full rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-brand-dark">Send Message</button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}