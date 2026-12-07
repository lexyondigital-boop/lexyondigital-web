import type { Metadata } from "next";
import { ElegirAviso } from "@/components/legal/ElegirAviso";
import { metadataPagina } from "@/lib/metadata-pagina";

export const metadata: Metadata = metadataPagina({
  titulo: "Aviso de privacidad profesionales — LexyonDigital",
  descripcion: "Avisos de privacidad para los abogados (LexyonLegal), contadores (LexyonContable) y profesionales de la salud (LexyonSalud) del directorio.",
  ruta: "/privacidad/profesionales",
});

export default function Page() {
  return <ElegirAviso para="profesionales" />;
}
