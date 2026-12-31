import type { Metadata } from "next";
import Link from "next/link";
import { SquarePen } from "lucide-react";
import OpinionTable from "@/app/components/admin/OpinionTable";
import Status from "@/app/components/admin/Status";
import { buttonClass } from "@/app/components/admin/button-class";
import { requireAdmin } from "@/lib/auth";
import { formatStamp } from "@/lib/format";
import { adminListOpinions } from "@/lib/opinions";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const { supabase } = await requireAdmin();
  const updated = await adminListOpinions(supabase);
  const recent = [...updated].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5);
  const count = (test: (item: (typeof updated)[number]) => boolean) => updated.filter(test).length;

  const stats = [
    { label: "Total Opinions", value: updated.length, href: "/admin/opinions" },
    {
      label: "Published Opinions",
      value: count((item) => item.status === "published" && !item.archived),
      href: "/admin/opinions?status=published",
    },
    {
      label: "Drafts",
      value: count((item) => item.status === "draft" && !item.archived),
      href: "/admin/opinions?status=draft",
    },
    {
      label: "Archived Articles",
      value: count((item) => item.archived),
      href: "/admin/opinions?status=archived",
    },
  ];

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <Link href="/admin/opinions/new" className={buttonClass()}>
          <SquarePen aria-hidden="true" />
          Create Opinion
        </Link>
      </div>
      <ul className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-[#dbe1e6] bg-[#dbe1e6] lg:grid-cols-4">
        {stats.map((item) => (
          <li key={item.label}>
            <Link href={item.href} className="block h-full bg-white p-5 hover:bg-[#f7f9fa]">
              <span className="block text-3xl font-bold tabular-nums">{item.value}</span>
              <span className="mt-1 block text-sm text-[#46535f]">{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
      {updated.length === 0 ? (
        <div className="mt-6 rounded-lg border border-[#dbe1e6] bg-white p-10 text-center">
          <p className="text-lg font-semibold">You have not written anything here yet</p>
          <p className="mt-1 text-[#46535f]">Your first article can be saved as a draft before you publish it.</p>
        </div>
      ) : (
        <div className="mt-9 grid items-start gap-8 2xl:grid-cols-[1fr_24rem]">
          <section className="min-w-0">
            <h2 className="mb-3 text-lg font-bold">Recently updated</h2>
            <OpinionTable opinions={updated.slice(0, 6)} />
          </section>
          <section>
            <h2 className="mb-3 text-lg font-bold">Recent articles</h2>
            <ul className="divide-y divide-[#e6eaed] rounded-lg border border-[#dbe1e6] bg-white">
              {recent.map((item) => (
                <li key={item.id} className="p-4">
                  <Link href={`/admin/opinions/${item.id}/edit`} className="font-semibold hover:underline">
                    {item.title}
                  </Link>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#5d6b77]">
                    <Status opinion={item} />
                    Created {formatStamp(item.createdAt)}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </>
  );
}
