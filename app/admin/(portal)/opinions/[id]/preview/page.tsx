import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Status from "@/app/components/admin/Status";
import { buttonClass } from "@/app/components/admin/button-class";
import ArticleView from "@/app/components/opinion/ArticleView";
import { requireAdmin } from "@/lib/auth";
import { adminGetOpinion, loadAuthor } from "@/lib/opinions";

export const metadata: Metadata = { title: "Preview" };

export default async function PreviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { supabase } = await requireAdmin();
  const { id } = await params;
  const [opinion, author] = await Promise.all([adminGetOpinion(supabase, id), loadAuthor(supabase)]);
  if (!opinion) notFound();
  return (
    <>
      <div className="flex flex-wrap items-center gap-4">
        <h1 className="text-2xl font-bold">Preview</h1>
        <Status opinion={opinion} />
        <Link href={`/admin/opinions/${opinion.id}/edit`} className={buttonClass("outline", "ml-auto")}>
          Edit article
        </Link>
      </div>
      <div className="mt-6 rounded-lg border border-[#dbe1e6] bg-white pb-16">
        <ArticleView opinion={opinion} author={author} />
      </div>
    </>
  );
}
