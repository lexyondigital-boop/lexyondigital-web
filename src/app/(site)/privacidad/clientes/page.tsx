import type { Metadata } from "next";
import { ElegirAviso } from "@/components/legal/ElegirAviso";
import { metadataPagina } from "@/lib/metadata-pagina";

export const metadata: Metadata = metadataPagina({
  titulo: "Aviso de privacidad clientes — LexyonDigital",
  descripcion: "Avisos de privacidad para quienes buscan abogado (LexyonLegal), contador (LexyonContable) o profesional de la salud (LexyonSalud).",
  ruta: "/privacidad/clientes",
});

export default function Page() {
  return <ElegirAviso para="clientes" />;
}
