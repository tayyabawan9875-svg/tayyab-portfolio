import type { Metadata } from "next";
import OpinionEditor from "@/app/components/admin/OpinionEditor";
import { requireAdmin } from "@/lib/auth";
import { loadAuthor, loadCategories } from "@/lib/opinions";

export const metadata: Metadata = { title: "Create opinion" };

export default async function NewOpinionPage() {
  const { supabase } = await requireAdmin();
  const [author, categories] = await Promise.all([loadAuthor(supabase), loadCategories(supabase)]);
  return <OpinionEditor author={author} categories={categories} />;
}
