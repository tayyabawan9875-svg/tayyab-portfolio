import type { Metadata } from "next";
import Contact from "@/app/components/Contact";

export const metadata: Metadata = { title: "Contact" };

export default function Page() {
  return <Contact />;
}
