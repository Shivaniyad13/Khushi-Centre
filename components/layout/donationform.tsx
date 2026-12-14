"use client";
import { useState } from "react";
import { Heart } from "lucide-react";
import { campaigns } from "@/data/campaigns";

export default function DonateForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 p-8 text-center">
        <p className="text-lg font-semibold text-green-800">
          Thank you for your contribution!
          <Heart aria-hidden="true" className="ml-2 inline h-4 w-4" />
        </p>
        <p className="mt-2 text-sm text-green-700">
          We will reach out to you soon.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="space-y-5 rounded-xl border border-gray-100 bg-white p-8 shadow-sm"
    >
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Name *
        </label>
        <input
          type="text"
          required
          className="mt-1 w-full rounded-md border border-gray-300 px-4 py-2.5 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Phone Number *
        </label>
        <input
          type="tel"
          required
          className="mt-1 w-full rounded-md border border-gray-300 px-4 py-2.5 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Your Contribution
        </label>
        <input
          type="text"
          className="mt-1 w-full rounded-md border border-gray-300 px-4 py-2.5 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Which campaign would you like to contribute to? *
        </label>
        <select
          required
          className="mt-1 w-full rounded-md border border-gray-300 px-4 py-2.5 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
        >
          <option value="">Select an option</option>
          {campaigns.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.title}
            </option>
          ))}
        </select>
      </div>
      <button
        type="submit"
        className="w-full rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-brand-dark"
      >
        Submit
      </button>
    </form>
  );
}