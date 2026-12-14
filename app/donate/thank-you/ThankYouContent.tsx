"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, CircleX } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { apiUrl } from "@/lib/api";

export default function ThankYouContent() {
  const params = useSearchParams();
  const orderId = params.get("order_id");
  const [status, setStatus] = useState<"loading" | "success" | "failed">("loading");

  useEffect(() => {
    if (!orderId) {
      setStatus("failed");
      return;
    }

    (async () => {
      try {
        const res = await fetch(apiUrl("/api/cashfree/verify"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ order_id: orderId }),
        });
        const data = await res.json();
        setStatus(data.success ? "success" : "failed");
      } catch {
        setStatus("failed");
      }
    })();
  }, [orderId]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-teal-50 px-4 py-20">
      <div className="w-full max-w-lg rounded-3xl border border-gray-100 bg-white p-10 text-center shadow-xl">
        {status === "loading" && (
          <>
            <div className="mx-auto mb-6 h-12 w-12 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent" />
            <h1 className="text-2xl font-bold text-gray-900">Verifying your payment...</h1>
            <p className="mt-2 text-sm text-gray-600">Please wait a moment.</p>
          </>
        )}

        {status === "success" && (
          <>
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
              <CheckCircle2 aria-hidden="true" className="h-8 w-8 text-emerald-700" />
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900">Thank You!</h1>
            <p className="mt-3 text-gray-600">
              Your donation has been received successfully. Your generosity will help us
              create real change.
            </p>
            {orderId && (
              <p className="mt-4 text-xs text-gray-400">Order ID: {orderId}</p>
            )}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Link href="/" className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-brand-dark">
                Back to Home
              </Link>
              <Link href="/our-programme" className="rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50">
                See Our Work
              </Link>
            </div>
          </>
        )}

        {status === "failed" && (
          <>
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-rose-100">
              <CircleX aria-hidden="true" className="h-8 w-8 text-rose-700" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Payment Not Completed</h1>
            <p className="mt-3 text-gray-600">
              We couldn&apos;t verify your payment. If amount was deducted, it will be
              auto-refunded within 5-7 working days. Please contact us if the issue persists.
            </p>
            <div className="mt-8">
              <Link href="/donate-now" className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-brand-dark">
                Try Again
              </Link>
            </div>
          </>
        )}
      </div>
    </main>
  );
}