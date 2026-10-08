"use client";

import Image from "next/image";
import { useState } from "react";
import { load } from "@cashfreepayments/cashfree-js";

const campaigns = [
  "Viksit Bharat Mission",
  "Breast Cancer Mission",
  "Panchgavya Se Panchparivartan",
  "Bharat Against Corruption",
  "Sampoorn Bharat Yatra",
  "Green Ribbon Campaign",
  "Kushak Bakula Rinpoche Yatra",
  "Swach Bharat Mission",
  "Buy Back Environment",
  "Smiling Borders",
  "Swasth Bachpan Swasth Bhavishya Abhiyan",
  "Feed India Campaign",
];

export default function DonatePage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const name = ((formData.get("name") as string) || "").trim();
    const email = ((formData.get("email") as string) || "").trim();
    const phone = ((formData.get("phone") as string) || "").trim();
    const amount = formData.get("amount") as string;
    const campaign = ((formData.get("campaign") as string) || "").trim();
    const message = ((formData.get("message") as string) || "").trim();

    try {
      const res = await fetch("/backend/api/cashfree/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, amount, campaign, message }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create order");

      // ✅ Mode backend se aa raha hai
      const mode = (data.mode === "production" ? "production" : "sandbox") as
        | "production"
        | "sandbox";

      const cashfree = await load({ mode });

      await cashfree.checkout({
        paymentSessionId: data.payment_session_id,
        redirectTarget: "_self",
      });
    } catch (err) {
      console.error("Payment error:", err);
      setError(err instanceof Error ? err.message : "Payment failed. Please try again.");
      setLoading(false);
    }
  }

  return (
    <>
      <section className="relative isolate w-full overflow-hidden bg-brand-dark">
        <Image
          src="/images/donate-banner.jpg"
          alt="Donate Banner"
          width={1920}
          height={600}
          priority
          sizes="100vw"
          className="block h-auto w-full"
        />
        <div className="absolute inset-0 bg-black/30" />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Why Donate to Khushi Centre?
            </h2>
            <p className="mt-3 text-gray-600">
              Every rupee is used with transparency and care. Here&apos;s how your donation helps:
            </p>
            <ul className="mt-6 space-y-4 text-gray-700">
              <li className="flex gap-3"><span className="text-brand">💚</span><span><b>₹500</b> — School kit for one child</span></li>
              <li className="flex gap-3"><span className="text-brand">💚</span><span><b>₹1,000</b> — One month of free tuition</span></li>
              <li className="flex gap-3"><span className="text-brand">💚</span><span><b>₹2,500</b> — Health check-up for 10 people</span></li>
              <li className="flex gap-3"><span className="text-brand">💚</span><span><b>₹5,000</b> — Skill training for one woman</span></li>
            </ul>

            <div className="mt-10 rounded-2xl bg-brand-light p-6">
              <h3 className="font-semibold text-gray-900">Bank Transfer Details</h3>
              <dl className="mt-4 space-y-3 text-sm text-gray-700">
                <div className="flex justify-between gap-4">
                  <dt>Account Name</dt>
                  <dd className="text-right font-medium">Khushi Centre for Rehabilitation & Research</dd>
                </div>
                <div className="flex justify-between gap-4"><dt>Account No.</dt><dd className="font-medium">37124417001</dd></div>
                <div className="flex justify-between gap-4"><dt>IFSC Code</dt><dd className="font-medium">SBIN0001416</dd></div>
                <div className="flex justify-between gap-4"><dt>Bank</dt><dd className="font-medium">State Bank Of India</dd></div>
              </dl>
            </div>

            <div className="mt-8 rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900">Scan &amp; Donate via UPI</h3>
              <p className="mt-2 text-sm text-gray-600">Scan the QR code using any UPI app.</p>
              <div className="relative mx-auto mt-6 aspect-square w-full max-w-[240px]">
                <Image src="/images/donate-qr.jpeg" alt="UPI QR Code" fill sizes="240px" className="object-contain" />
              </div>
              <p className="mt-4 text-sm text-gray-600">UPI ID</p>
              <p className="mt-1 text-base font-semibold text-gray-900">49122452@sbi</p>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900">Make a Donation</h2>
            <p className="mt-2 text-sm text-gray-600">
              Pay instantly via UPI, Card, Netbanking or Wallet — 100% secure.
            </p>

            <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-gray-700">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input id="name" name="name" type="text" required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                  placeholder="Your name" />
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-gray-700">Email</label>
                <input id="email" name="email" type="email"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                  placeholder="you@example.com" />
              </div>

              <div>
                <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-gray-700">
                  Phone <span className="text-red-500">*</span>
                </label>
                <input id="phone" name="phone" type="tel" required pattern="[0-9+ -]{10,15}"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                  placeholder="+91-9217396124" />
              </div>

              <div>
                <label htmlFor="campaign" className="mb-1.5 block text-sm font-medium text-gray-700">Select Campaign</label>
                <select id="campaign" name="campaign" defaultValue=""
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20">
                  <option value="" disabled>Choose a campaign to support</option>
                  {campaigns.map((c) => (<option key={c} value={c}>{c}</option>))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Amount (₹) <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {["500", "1000", "2500", "5000"].map((amount) => (
                    <button key={amount} type="button"
                      onClick={() => {
                        const input = document.getElementById("amount") as HTMLInputElement | null;
                        if (input) input.value = amount;
                      }}
                      className="rounded-lg border border-gray-300 py-2 text-sm font-medium text-gray-700 transition hover:border-brand hover:text-brand">
                      ₹{amount}
                    </button>
                  ))}
                </div>
                <input id="amount" name="amount" type="number" min="1" required
                  className="mt-3 w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                  placeholder="Or enter custom amount" />
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-gray-700">Message</label>
                <textarea id="message" name="message" rows={3}
                  className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                  placeholder="Write a message (optional)" />
              </div>

              {error && (
                <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>
              )}

              <button type="submit" disabled={loading}
                className="w-full rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60">
                {loading ? "Opening secure checkout..." : "Proceed to Donate"}
              </button>

              <p className="text-center text-xs text-gray-500">
                You&apos;ll be redirected to Cashfree secure page. UPI · Card · Netbanking · Wallet
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}