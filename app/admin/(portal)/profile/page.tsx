import type { Metadata } from "next";
import ProfileForm from "@/app/components/admin/ProfileForm";
import { requireAdmin } from "@/lib/auth";
import { loadAuthor } from "@/lib/opinions";

export const metadata: Metadata = { title: "Author profile" };

export default async function ProfilePage() {
  const { supabase } = await requireAdmin();
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">Author profile</h1>
      <ProfileForm author={await loadAuthor(supabase)} />
    </>
  );
}
