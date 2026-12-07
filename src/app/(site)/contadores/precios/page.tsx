import { metadataPrecios, PaginaPrecios } from "@/components/directorio/Precios";

export const metadata = metadataPrecios("contable");

export default function Page() {
  return <PaginaPrecios tipo="contable" />;
}
