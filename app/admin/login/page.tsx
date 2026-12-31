import type { Metadata } from "next";
import { redirect } from "next/navigation";
import LoginForm from "@/app/components/admin/LoginForm";
import { site } from "@/app/data/site";
import { getAdmin } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage() {
  if (await getAdmin()) redirect("/admin");
  return (
    <main className="grid min-h-dvh place-items-center px-5 py-12">
      <div className="w-full max-w-sm">
        <h1 className="font-editorial text-4xl font-semibold">{site.name}</h1>
        <p className="mt-2 text-[#46535f]">Sign in to write and manage articles.</p>
        {isSupabaseConfigured ? (
          <LoginForm />
        ) : (
          <p className="mt-8 rounded-md border border-[#e0c98f] bg-[#fdf6e3] p-4 leading-relaxed">
            The admin portal is not connected to a database yet. Follow the setup steps in
            ADMIN-SETUP.md, then restart the website.
          </p>
        )}
      </div>
    </main>
  );
}
