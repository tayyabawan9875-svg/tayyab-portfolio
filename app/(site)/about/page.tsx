import type { Metadata } from "next";
import AboutPage from "@/app/components/About";
import { getAuthor } from "@/lib/opinions";

export const metadata: Metadata = { title: "About" };

export default async function Page() {
  return <AboutPage author={await getAuthor()} />;
}
