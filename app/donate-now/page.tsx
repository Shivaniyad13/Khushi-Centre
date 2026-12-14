"use client";

import Image from "next/image";
import { useState } from "react";
import { load } from "@cashfreepayments/cashfree-js";
import { apiUrl } from "@/lib/api";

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

async function readApiResponse(response: Response): Promise<Record<string, unknown>> {
  const text = await response.text();
  let payload: unknown;

  try {
    payload = JSON.parse(text);
  } catch {
    throw new Error(
      `Donation service returned an invalid response (${response.status}). Please try again.`
    );
  }

  if (!payload || typeof payload !== "object") {
    throw new Error("Donation service returned an invalid response. Please try again.");
  }
  return payload as Record<string, unknown>;
}

export default function DonatePage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"cashfree" | "upi">("cashfree");
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSubmitted(false);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = ((formData.get("name") as string) || "").trim();
    const email = ((formData.get("email") as string) || "").trim();
    const phone = ((formData.get("phone") as string) || "").trim();
    const amount = formData.get("amount") as string;
    const campaign = ((formData.get("campaign") as string) || "").trim();
    const message = ((formData.get("message") as string) || "").trim();

    try {
      if (paymentMethod === "upi") {
        const screenshot = formData.get("screenshot");
        if (!(screenshot instanceof File) || screenshot.size === 0) {
          throw new Error("Please upload your payment screenshot.");
        }
        if (screenshot.size > 5 * 1024 * 1024) {
          throw new Error("Screenshot must be 5 MB or smaller.");
        }

        const donationData = new FormData();
        donationData.set("name", name);
        donationData.set("email", email);
        donationData.set("phone", phone);
        donationData.set("amount", amount);
        donationData.set("campaign", campaign);
        donationData.set("message", message);
        donationData.set("screenshot", screenshot);

        const response = await fetch(apiUrl("/api/donation"), {
          method: "POST",
          body: donationData,
        });
        const data = await readApiResponse(response);
        if (!response.ok) {
          throw new Error(
            typeof data.error === "string" ? data.error : "Failed to submit donation proof."
          );
        }
        setSubmitted(true);
        form.reset();
        return;
      }

      const res = await fetch(apiUrl("/api/cashfree/create-order"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, amount, campaign, message }),
      });

      const data = await readApiResponse(res);
      if (!res.ok) {
        throw new Error(
          typeof data.error === "string" ? data.error : "Failed to create payment order."
        );
      }
      if (typeof data.payment_session_id !== "string" || !data.payment_session_id) {
        throw new Error("Payment provider did not return a checkout session. Please try UPI instead.");
      }

      if (data.mode !== "production" && data.mode !== "sandbox") {
        throw new Error("Payment service returned an invalid checkout mode. Please try again.");
      }

      const cashfree = await load({ mode: data.mode });
      if (!cashfree) throw new Error("Secure checkout could not be loaded. Please try UPI instead.");

      const checkoutResult: unknown = await cashfree.checkout({
        paymentSessionId: data.payment_session_id,
        redirectTarget: "_self",
      });
      if (
        checkoutResult &&
        typeof checkoutResult === "object" &&
        "error" in checkoutResult &&
        checkoutResult.error
      ) {
        const checkoutError = checkoutResult.error;
        const message =
          checkoutError &&
          typeof checkoutError === "object" &&
          "message" in checkoutError &&
          typeof checkoutError.message === "string"
            ? checkoutError.message
            : "Cashfree could not open secure checkout.";
        throw new Error(message);
      }
    } catch (err) {
      console.error("Payment error:", err);
      setError(
        err instanceof TypeError
          ? "Could not connect to the donation service. Please try again or use UPI / Bank Transfer."
          : err instanceof Error
            ? err.message
            : "Payment failed. Please try again."
      );
    } finally {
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
              <li className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" /><span><b>₹500</b> — School kit for one child</span></li>
              <li className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" /><span><b>₹1,000</b> — One month of free tuition</span></li>
              <li className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" /><span><b>₹2,500</b> — Health check-up for 10 people</span></li>
              <li className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" /><span><b>₹5,000</b> — Skill training for one woman</span></li>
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
              Donate securely online or submit your UPI payment receipt for verification.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-2 rounded-xl bg-gray-100 p-1">
              <button
                type="button"
                onClick={() => {
                  setPaymentMethod("cashfree");
                  setError("");
                  setSubmitted(false);
                }}
                aria-pressed={paymentMethod === "cashfree"}
                className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                  paymentMethod === "cashfree"
                    ? "bg-white text-brand shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Online Payment
              </button>
              <button
                type="button"
                onClick={() => {
                  setPaymentMethod("upi");
                  setError("");
                  setSubmitted(false);
                }}
                aria-pressed={paymentMethod === "upi"}
                className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                  paymentMethod === "upi"
                    ? "bg-white text-brand shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                UPI / Bank Transfer
              </button>
            </div>

            {submitted && (
              <p className="mt-5 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-800" role="status">
                Thank you. Your donation and payment screenshot have been submitted for verification.
              </p>
            )}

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

              {paymentMethod === "upi" && (
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                  <label htmlFor="screenshot" className="mb-1.5 block text-sm font-semibold text-gray-800">
                    Payment screenshot <span className="text-red-500">*</span>
                  </label>
                  <p className="mb-3 text-xs text-gray-600">
                    Complete your UPI or bank transfer first, then attach its receipt (JPG, PNG, or WebP; up to 5 MB).
                  </p>
                  <input
                    id="screenshot"
                    name="screenshot"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    required
                    className="block w-full text-sm text-gray-700 file:mr-3 file:rounded-lg file:border-0 file:bg-white file:px-4 file:py-2 file:font-medium file:text-gray-700 hover:file:bg-gray-100"
                  />
                </div>
              )}

              {error && (
                <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600" role="alert">{error}</p>
              )}

              <button type="submit" disabled={loading}
                className="w-full rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60">
                {loading
                  ? paymentMethod === "cashfree"
                    ? "Opening secure checkout..."
                    : "Submitting payment proof..."
                  : paymentMethod === "cashfree"
                    ? "Proceed to Donate"
                    : "Submit Donation & Screenshot"}
              </button>

              <p className="text-center text-xs text-gray-500">
                {paymentMethod === "cashfree"
                  ? "You’ll be redirected to Cashfree secure checkout. UPI · Card · Netbanking · Wallet"
                  : "Your donation will remain pending until the payment is verified."}
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}