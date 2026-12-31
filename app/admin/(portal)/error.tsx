"use client";

import { buttonClass } from "@/app/components/admin/ui";

export default function PortalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="max-w-lg py-16">
      <h1 className="text-2xl font-bold">This page could not load</h1>
      <p className="mt-2 leading-relaxed text-[#46535f]">
        The database could not be reached, or its setup is not finished. Nothing has been lost.
      </p>
      <button type="button" onClick={reset} className={buttonClass("primary", "mt-6")}>
        Try again
      </button>
    </div>
  );
}
