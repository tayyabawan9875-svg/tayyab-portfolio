"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="mx-auto max-w-2xl px-5 py-40 text-center font-interface">
      <h1 className="font-editorial text-4xl font-semibold text-[#021B2C]">This page could not load</h1>
      <p className="mt-4 text-lg text-[#46535f]">
        The articles could not be reached just now. Please try again in a moment.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 h-12 bg-[#021B2C] px-6 font-semibold text-white hover:bg-[#1d4f86]"
      >
        Try again
      </button>
    </section>
  );
}
