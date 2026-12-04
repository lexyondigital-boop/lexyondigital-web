import { metadataRegistro, PaginaRegistro } from "@/components/directorio/Paginas";

export const dynamic = "force-dynamic";
export const metadata = metadataRegistro("legal");

export default function Page() {
  return <PaginaRegistro tipo="legal" />;
}
