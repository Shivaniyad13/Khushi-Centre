import { Suspense } from "react";
import ThankYouContent from "./ThankYouContent";

export default function ThankYouPage() {
  return (
    <Suspense
      fallback={
        <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:px-8">
          <div className="text-6xl">💚</div>

          <h1 className="mt-6 text-3xl font-bold text-gray-900 sm:text-4xl">
            Thank you for your donation!
          </h1>

          <p className="mt-4 text-gray-600">
            Loading donation details...
          </p>
        </section>
      }
    >
      <ThankYouContent />
    </Suspense>
  );
}