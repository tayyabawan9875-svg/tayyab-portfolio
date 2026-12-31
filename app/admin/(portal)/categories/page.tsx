import type { Metadata } from "next";
import CategoryManager from "@/app/components/admin/CategoryManager";
import { requireAdmin } from "@/lib/auth";
import { adminListOpinions, loadCategories } from "@/lib/opinions";

export const metadata: Metadata = { title: "Categories" };

export default async function CategoriesPage() {
  const { supabase } = await requireAdmin();
  const [categories, opinions] = await Promise.all([
    loadCategories(supabase),
    adminListOpinions(supabase),
  ]);
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">Categories</h1>
      <CategoryManager
        categories={categories.map(({ id, name }) => ({
          id,
          name,
          count: opinions.filter((item) => item.category?.id === id).length,
        }))}
      />
    </>
  );
}
