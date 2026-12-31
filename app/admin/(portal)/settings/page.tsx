import type { Metadata } from "next";
import Link from "next/link";
import PasswordForm from "@/app/components/admin/PasswordForm";
import { buttonClass } from "@/app/components/admin/button-class";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const { user } = await requireAdmin();
  return (
    <div className="max-w-2xl">
      <h1 className="mb-6 text-2xl font-bold">Settings</h1>
      <section className="rounded-lg border border-[#dbe1e6] bg-white p-6">
        <h2 className="text-lg font-bold">Author details</h2>
        <p className="mt-1 mb-4 text-[#46535f]">Name, picture, designation and biography.</p>
        <Link href="/admin/profile" className={buttonClass("outline")}>
          Edit author profile
        </Link>
      </section>
      <section className="mt-6 rounded-lg border border-[#dbe1e6] bg-white p-6">
        <h2 className="text-lg font-bold">Password</h2>
        <p className="mt-1 mb-5 text-[#46535f]">You are signed in as {user.email}.</p>
        <PasswordForm />
      </section>
    </div>
  );
}
