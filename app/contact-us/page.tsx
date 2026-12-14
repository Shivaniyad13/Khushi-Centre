"use client";

import { useState } from "react";
import {
  CheckCircle2,
  CircleX,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { apiUrl } from "@/lib/api";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch(apiUrl("/api/contact"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const text = await res.text();
      let payload: unknown;
      try {
        payload = JSON.parse(text) as unknown;
      } catch {
        throw new Error(
          `Contact service returned an invalid response (${res.status}). Please try again.`
        );
      }
      if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
        throw new Error(
          `Contact service returned an invalid response (${res.status}). Please try again.`
        );
      }
      const data = payload as { error?: unknown };

      if (!res.ok) {
        throw new Error(
          typeof data.error === "string" ? data.error : "Something went wrong"
        );
      }

      setStatus("success");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Failed to send");
    }
  };

  return (
    <>
      <section className="relative isolate overflow-hidden bg-brand-dark">
        <div className="mx-auto max-w-7xl px-4 py-20 text-center text-white sm:px-6 lg:px-8 lg:py-28">
          <h1 className="text-4xl font-bold sm:text-5xl">Contact Us</h1>
          <p className="mx-auto mt-4 max-w-2xl text-white/90">
            We&apos;d love to hear from you — whether it&apos;s a question, an idea, or a helping hand.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">Get in Touch</h2>
            <p className="mt-3 text-gray-600">
              Reach out through any of the channels below, or fill the form and we&apos;ll get back to you within 24 hours.
            </p>
            <ul className="mt-8 space-y-5 text-gray-700">
              <li className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand">
                  <MapPin aria-hidden="true" className="h-5 w-5" />
                </span>

                <div>
                  <p className="font-semibold">Office Address</p>
                  <p className="text-sm text-gray-600">
                  S2/886, Sector 5, Kalinga Road, Vaishali, Ghaziabad, Uttar Pradesh – 201010
                  </p>
                </div>
              </li>

              <li className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand">
                  <Phone aria-hidden="true" className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold">Phone</p>
                  <p className="text-sm text-gray-600">+91-9217396124</p>
                </div>
              </li>

              <li className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand">
                  <Mail aria-hidden="true" className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-sm text-gray-600">admin@khushicentre.in</p>
                </div>
              </li>

              <li className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand">
                  <MessageCircle aria-hidden="true" className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold">WhatsApp</p>
                  <p className="text-sm text-gray-600">+91-9217396124</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900">Send us a Message</h2>

            {status === "success" && (
              <div className="mt-4 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">
                <CheckCircle2 aria-hidden="true" className="mr-2 inline h-4 w-4" />
                Message sent! We&apos;ll get back to you soon.
              </div>
            )}

            {status === "error" && (
              <div className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
                <CircleX aria-hidden="true" className="mr-2 inline h-4 w-4" />
                {errorMsg}
              </div>
            )}

            <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                  placeholder="+91-9217396124"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">Message</label>
                <textarea
                  rows={5}
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                  placeholder="Write your message..."
                />
              </div>
              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-brand-dark disabled:opacity-60"
              >
                {status === "loading" ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}