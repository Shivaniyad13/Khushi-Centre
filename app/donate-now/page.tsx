import Image from "next/image";

export default function DonatePage() {
  return (
    <>
      {/* =========================
          HERO / DONATE BANNER
          (No crop — natural aspect ratio)
      ========================== */}
      <section className="relative isolate w-full overflow-hidden bg-brand-dark">
        {/* Banner Image — natural ratio, never cropped */}
        <Image
          src="/images/donate-banner.jpg"
          alt="Donate Banner"
          width={1920}
          height={600}
          priority
          sizes="100vw"
          className="block h-auto w-full"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/30" />

        {/* Text Content */}
        <div className="absolute inset-0 flex items-center justify-center px-4 text-center text-white sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <h1 className="text-4xl font-bold sm:text-5xl">Donate Now</h1>
            <p className="mx-auto mt-4 max-w-2xl text-white/90">
              Help Put A Smile On A Child&apos;s Face
            </p>
          </div>
        </div>
      </section>

      {/* =========================
          MAIN DONATION SECTION
      ========================== */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* =========================
              LEFT SIDE
          ========================== */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Why Donate to Khushi Centre?
            </h2>

            <p className="mt-3 text-gray-600">
              Every rupee is used with transparency and care. Here&apos;s how
              your donation helps:
            </p>

            {/* Donation Impact */}
            <ul className="mt-6 space-y-4 text-gray-700">
              <li className="flex gap-3">
                <span className="text-brand">💚</span>
                <span>
                  <b>₹500</b> — School kit for one child (bag, books,
                  stationery)
                </span>
              </li>

              <li className="flex gap-3">
                <span className="text-brand">💚</span>
                <span>
                  <b>₹1,000</b> — One month of free tuition for a student
                </span>
              </li>

              <li className="flex gap-3">
                <span className="text-brand">💚</span>
                <span>
                  <b>₹2,500</b> — Health check-up for 10 people
                </span>
              </li>

              <li className="flex gap-3">
                <span className="text-brand">💚</span>
                <span>
                  <b>₹5,000</b> — Skill training for one woman
                </span>
              </li>
            </ul>

            {/* =========================
                BANK TRANSFER DETAILS
            ========================== */}
            <div className="mt-10 rounded-2xl bg-brand-light p-6">
              <h3 className="font-semibold text-gray-900">
                Bank Transfer Details
              </h3>

              <dl className="mt-4 space-y-3 text-sm text-gray-700">
                <div className="flex justify-between gap-4">
                  <dt>Account Name</dt>
                  <dd className="text-right font-medium">
                    Khushi Centre for Rehabilitation & Research
                  </dd>
                </div>

                <div className="flex justify-between gap-4">
                  <dt>Account No.</dt>
                  <dd className="font-medium">XXXXXXXXXXXX</dd>
                </div>

                <div className="flex justify-between gap-4">
                  <dt>IFSC Code</dt>
                  <dd className="font-medium">XXXX0000000</dd>
                </div>

                <div className="flex justify-between gap-4">
                  <dt>Bank</dt>
                  <dd className="font-medium">Your Bank Name</dd>
                </div>
              </dl>
            </div>

            {/* =========================
                UPI QR CODE
                (No crop — object-contain)
            ========================== */}
            <div className="mt-8 rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900">
                Scan & Donate via UPI
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                Scan the QR code using any UPI app to make your donation.
              </p>

              {/* QR Code — contain, never cropped */}
              <div className="relative mx-auto mt-6 aspect-square w-full max-w-[240px]">
                <Image
                  src="/images/donate-qr.jpeg"
                  alt="UPI QR Code"
                  fill
                  sizes="240px"
                  className="object-contain"
                />
              </div>

              <p className="mt-4 text-sm text-gray-600">UPI ID</p>

              <p className="mt-1 text-base font-semibold text-gray-900">
                49122452@sbi
              </p>
            </div>
          </div>

          {/* =========================
              RIGHT SIDE - DONATION FORM
          ========================== */}
          <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900">
              Make a Donation
            </h2>

            <p className="mt-2 text-sm text-gray-600">
              Your contribution can help us create a healthier, happier, and
              more inclusive society.
            </p>

            <form className="mt-6 space-y-5">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-sm font-medium text-gray-700"
                >
                  Full Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                  placeholder="Your name"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-medium text-gray-700"
                >
                  Email
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                  placeholder="you@example.com"
                />
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="mb-1.5 block text-sm font-medium text-gray-700"
                >
                  Phone
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                  placeholder="+91-9217396124"
                />
              </div>

              {/* Amount */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Amount (₹)
                </label>

                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {["500", "1000", "2500", "5000"].map((amount) => (
                    <button
                      key={amount}
                      type="button"
                      className="rounded-lg border border-gray-300 py-2 text-sm font-medium text-gray-700 transition hover:border-brand hover:text-brand"
                    >
                      ₹{amount}
                    </button>
                  ))}
                </div>

                <input
                  id="amount"
                  name="amount"
                  type="number"
                  min="1"
                  className="mt-3 w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                  placeholder="Or enter custom amount"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-medium text-gray-700"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                  placeholder="Write a message (optional)"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-brand-dark"
              >
                Proceed to Donate
              </button>

              <p className="text-center text-xs text-gray-500">
                Your donation is secure & tax-deductible.
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}