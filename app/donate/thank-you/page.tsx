// frontend/app/donate/thank-you/page.tsx
"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function ThankYouPage() {
  const params = useSearchParams();
  const id = params.get("id");

  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:px-8">
      <div className="text-6xl">💚</div>

      <h1 className="mt-6 text-3xl font-bold text-gray-900 sm:text-4xl">
        Thank you for your donation!
      </h1>

      <p className="mt-4 text-gray-600">
        Your contribution means the world to us. Our team will verify your
        payment and reach out shortly.
      </p>

      {id && (
        <p className="mt-6 rounded-lg bg-brand-light px-4 py-3 text-sm text-gray-700">
          Donation reference ID:{" "}
          <span className="font-semibold">#{id}</span>
        </p>
      )}

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-brand-dark"
        >
          Back to Home
        </Link>

        <Link
          href="/donate-now"
          className="rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 transition hover:border-brand hover:text-brand"
        >
          Donate Again
        </Link>
      </div>
    </section>
  );
}