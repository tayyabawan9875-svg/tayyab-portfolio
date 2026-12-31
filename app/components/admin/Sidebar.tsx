"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";
import {
  Archive,
  CheckCircle2,
  ExternalLink,
  FilePenLine,
  Files,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  SquarePen,
  Tags,
  UserRound,
} from "lucide-react";
import { signOut } from "@/app/admin/actions";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/opinions", label: "All Articles", icon: Files },
  { href: "/admin/opinions/new", label: "Create New Article", icon: SquarePen },
  { href: "/admin/opinions?status=published", label: "Opinion Page", icon: CheckCircle2 },
  { href: "/admin/opinions?status=draft", label: "Drafts", icon: FilePenLine },
  { href: "/admin/opinions?status=archived", label: "Archive Page", icon: Archive },
  { href: "/admin/categories", label: "Categories", icon: Tags },
  { href: "/admin/profile", label: "Author Profile", icon: UserRound },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

const row =
  "flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-[0.9375rem] font-medium transition-colors [&_svg]:size-4.5 [&_svg]:shrink-0";

function Links({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const status = useSearchParams().get("status");
  const here = status ? `${pathname}?status=${status}` : pathname;
  return (
    <nav aria-label="Admin" className="flex flex-1 flex-col">
      <ul className="space-y-0.5">
        {links.map(({ href, label, icon: Icon }) => (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={here === href ? "page" : undefined}
              className={`${row} ${here === href ? "bg-white text-[#021B2C]" : "text-white/80 hover:bg-white/10 hover:text-white"}`}
            >
              <Icon aria-hidden="true" />
              {label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-6 space-y-0.5 border-t border-white/15 pt-4 lg:mt-auto">
        <a href="/opinion" target="_blank" className={`${row} text-white/80 hover:bg-white/10 hover:text-white`}>
          <ExternalLink aria-hidden="true" />
          View Website
        </a>
        <form action={signOut}>
          <button type="submit" className={`${row} text-white/80 hover:bg-white/10 hover:text-white`}>
            <LogOut aria-hidden="true" />
            Logout
          </button>
        </form>
      </div>
    </nav>
  );
}

export default function Sidebar({ name }: { name: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col overflow-y-auto bg-[#021B2C] p-4 text-white lg:flex">
        <p className="px-3 pt-2 pb-6">
          <span className="block font-editorial text-2xl font-semibold">{name}</span>
          <span className="text-sm text-white/65">Publishing</span>
        </p>
        <Links />
      </aside>
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between bg-[#021B2C] px-4 text-white lg:hidden">
        <span className="font-editorial text-xl font-semibold">{name}</span>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger className="flex size-11 items-center justify-center rounded-md hover:bg-white/10">
            <Menu className="size-6" />
            <span className="sr-only">Open menu</span>
          </SheetTrigger>
          <SheetContent className="overflow-y-auto border-0 bg-[#021B2C] p-4 pt-14 font-interface text-white">
            <SheetTitle className="sr-only">Admin menu</SheetTitle>
            <SheetDescription className="sr-only">Links to each part of the portal</SheetDescription>
            <Links onNavigate={() => setOpen(false)} />
          </SheetContent>
        </Sheet>
      </header>
    </>
  );
}
