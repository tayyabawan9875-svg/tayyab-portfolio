import type { Metadata } from "next";
import OpinionEditor from "@/app/components/admin/OpinionEditor";
import { requireAdmin } from "@/lib/auth";
import { loadAuthor, loadCategories } from "@/lib/opinions";

export const metadata: Metadata = { title: "Create article" };

export default async function NewOpinionPage({
  searchParams,
}: {
  searchParams: Promise<{ to?: string | string[] }>;
}) {
  const { supabase } = await requireAdmin();
  const [author, categories, { to }] = await Promise.all([
    loadAuthor(supabase),
    loadCategories(supabase),
    searchParams,
  ]);
  const archive = to === "archive";
  return (
    <OpinionEditor
      key={archive ? "archive" : "opinion"}
      author={author}
      categories={categories}
      startArchived={archive}
    />
  );
}
