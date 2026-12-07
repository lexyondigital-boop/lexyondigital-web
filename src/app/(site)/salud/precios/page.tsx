import { metadataPrecios, PaginaPrecios } from "@/components/directorio/Precios";

export const metadata = metadataPrecios("salud");

export default function Page() {
  return <PaginaPrecios tipo="salud" />;
}
