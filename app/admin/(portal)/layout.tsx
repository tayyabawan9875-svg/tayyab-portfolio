import { Suspense } from "react";
import Sidebar from "@/app/components/admin/Sidebar";
import { ToastProvider } from "@/app/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { loadAuthor } from "@/lib/opinions";

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const { supabase } = await requireAdmin();
  const author = await loadAuthor(supabase);
  return (
    <ToastProvider>
      <div className="lg:flex">
        <Suspense>
          <Sidebar name={author.name} />
        </Suspense>
        <main className="min-w-0 flex-1 px-4 py-7 sm:px-7 lg:px-9">{children}</main>
      </div>
    </ToastProvider>
  );
}
