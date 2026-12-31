import Footer from "@/app/components/Footer";
import SiteNavigation from "@/app/components/SiteNavigation";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh flex flex-col p-1 md:p-3">
      <SiteNavigation />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
