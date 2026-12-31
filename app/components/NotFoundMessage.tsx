import Link from "next/link";

export default function NotFoundMessage() {
  return (
    <section className="mx-auto max-w-2xl px-5 py-40 text-center font-interface">
      <h1 className="font-editorial text-4xl font-semibold text-[#021B2C]">This page is not here</h1>
      <p className="mt-4 text-lg text-[#46535f]">
        The address may be wrong, or the article may no longer be published.
      </p>
      <p className="mt-8 flex justify-center gap-6 font-semibold text-[#1d4f86]">
        <Link href="/opinion" className="underline underline-offset-4">
          Read Opinion
        </Link>
        <Link href="/archive" className="underline underline-offset-4">
          Browse the Archive
        </Link>
      </p>
    </section>
  );
}
