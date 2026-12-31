"use client";

import ErrorMessage from "@/app/error";

/** Keeps the normal header and footer. The dark band sits behind the menu. */
export default function SiteError(props: { error: Error; reset: () => void }) {
  return (
    <>
      <div className="h-24 rounded-2xl bg-[#021B2C]" />
      <ErrorMessage {...props} />
    </>
  );
}
