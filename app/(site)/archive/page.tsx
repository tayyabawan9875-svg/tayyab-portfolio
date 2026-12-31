import type { Metadata } from "next";
import { Suspense } from "react";
import ArchiveBrowser from "@/app/components/ArchiveBrowser";
import { site } from "@/app/data/site";
import { getColumns } from "@/lib/opinions";

export const metadata: Metadata = {
  title: "Article Archive",
  description: `A collection of published columns, research, historical perspectives, and political analysis by ${site.name}.`,
  alternates: { canonical: "/archive" },
};

export default async function ArchivePage() {
  const items = (await getColumns()).filter((item) => item.archived);
  return (
    <Suspense>
      <ArchiveBrowser items={items} />
    </Suspense>
  );
}
