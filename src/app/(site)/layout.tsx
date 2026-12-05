import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MedicionGoogle } from "@/components/MedicionGoogle";
import { MarcoSitio } from "@/components/MarcoSitio";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <MarcoSitio>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <MedicionGoogle />
    </MarcoSitio>
  );
}
