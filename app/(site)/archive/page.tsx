import type { Metadata } from "next";
import { Suspense } from "react";
import ArchiveBrowser, { type ArchiveItem } from "@/app/components/ArchiveBrowser";
import { columns, topicOf } from "@/app/data/columns";
import { site } from "@/app/data/site";
import { listArchivedOpinions } from "@/lib/opinions";

export const metadata: Metadata = {
  title: "Article Archive",
  description: `A collection of published columns, research, historical perspectives, and political analysis by ${site.name}.`,
  alternates: { canonical: "/archive" },
};

export default async function ArchivePage() {
  const moved = await listArchivedOpinions();
  const items: ArchiveItem[] = [
    ...moved.map((item) => ({
      id: item.id,
      href: `/opinion/${item.slug}`,
      title: item.title,
      excerpt: item.excerpt,
      category: item.category?.name ?? "Other",
      date: item.publishedAt!,
      minutes: item.readingTime,
      image: item.featuredImage,
    })),
    ...columns.map((item) => ({
      id: String(item.id),
      href: `/archive/${item.slug}`,
      title: item.title,
      excerpt: item.excerpt,
      category: topicOf(item).title,
      date: `${item.date}T00:00:00+05:00`,
      minutes: item.minutes,
      image: null,
    })),
  ];
  return (
    <Suspense>
      <ArchiveBrowser items={items} />
    </Suspense>
  );
}
