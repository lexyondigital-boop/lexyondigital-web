import { metadataPrecios, PaginaPrecios } from "@/components/directorio/Precios";

export const metadata = metadataPrecios("legal");

export default function Page() {
  return <PaginaPrecios tipo="legal" />;
}
