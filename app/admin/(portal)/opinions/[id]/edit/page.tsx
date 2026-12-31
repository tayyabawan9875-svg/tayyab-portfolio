import type { Metadata } from "next";
import { notFound } from "next/navigation";
import OpinionEditor from "@/app/components/admin/OpinionEditor";
import { requireAdmin } from "@/lib/auth";
import { adminGetOpinion, loadAuthor, loadCategories } from "@/lib/opinions";

export const metadata: Metadata = { title: "Edit opinion" };

export default async function EditOpinionPage({ params }: { params: Promise<{ id: string }> }) {
  const { supabase } = await requireAdmin();
  const { id } = await params;
  const [opinion, author, categories] = await Promise.all([
    adminGetOpinion(supabase, id),
    loadAuthor(supabase),
    loadCategories(supabase),
  ]);
  if (!opinion) notFound();
  return <OpinionEditor key={opinion.id} opinion={opinion} author={author} categories={categories} />;
}
