import type { Metadata } from "next";
import AboutPage from "@/app/components/About";
import { getAuthor, getColumnsOrNone } from "@/lib/opinions";

export const metadata: Metadata = { title: "About" };

export default async function Page() {
  const [author, columns] = await Promise.all([getAuthor(), getColumnsOrNone()]);
  return <AboutPage author={author} total={columns.length} />;
}
