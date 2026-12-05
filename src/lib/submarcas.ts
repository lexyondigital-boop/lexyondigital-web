import type { Tema } from "@/context/ThemeContext";
import { URL_WHATSAPP } from "@/lib/sitio";

// Sub-marcas con su propio look dentro del sitio: tema fijo (sin selector),
// logo "LexyonDigital Legal" / "LexyonDigital Contabilidad" y un menú solo
// con lo suyo. El pie de página sigue siendo el general por ahora.
//   Legal:  /servicios/asesoria-legal y todo /abogados  -> tema Negro (naranja)
//   Contable: /servicios/contabilidad y todo /contadores -> Blanco tornasol (turquesa)
export type Submarca = "legal" | "contable";

export type ConfigSubmarca = {
  nombre: string; // lo que sigue a "LexyonDigital" en el logo
  tema: Tema;
  inicio: string;
  directorio: string;
  menu: { href: string; label: string }[];
  whatsapp: string;
};

export const SUBMARCAS: Record<Submarca, ConfigSubmarca> = {
  legal: {
    nombre: "Legal",
    tema: "negro",
    inicio: "/servicios/asesoria-legal",
    directorio: "/abogados",
    menu: [
      { href: "/servicios/asesoria-legal", label: "Asesoría legal" },
      { href: "/abogados", label: "Buscar abogado" },
      { href: "/abogados/registro", label: "Soy abogado" },
    ],
    whatsapp: `${URL_WHATSAPP}?text=${encodeURIComponent("Hola, me interesa LexyonDigital Legal.")}`,
  },
  contable: {
    nombre: "Contabilidad",
    tema: "tornasol-claro",
    inicio: "/servicios/contabilidad",
    directorio: "/contadores",
    menu: [
      { href: "/servicios/contabilidad", label: "Contabilidad" },
      { href: "/contadores", label: "Buscar contador" },
      { href: "/contadores/registro", label: "Soy contador" },
    ],
    whatsapp: `${URL_WHATSAPP}?text=${encodeURIComponent("Hola, me interesa LexyonDigital Contable.")}`,
  },
};

const RUTAS: Record<Submarca, string[]> = {
  legal: ["/servicios/asesoria-legal", "/abogados"],
  contable: ["/servicios/contabilidad", "/contadores"],
};

export function submarcaDeRuta(ruta: string | null | undefined): Submarca | null {
  if (!ruta) return null;
  const limpia = ruta.length > 1 ? ruta.replace(/\/+$/, "") : ruta;
  for (const s of Object.keys(RUTAS) as Submarca[]) {
    if (RUTAS[s].some((r) => limpia === r || limpia.startsWith(`${r}/`))) return s;
  }
  return null;
}

// Enlace activo del menú: el directorio queda activo también en los
// perfiles (/abogados/ana-lopez-merida), no en el registro.
export function enlaceActivo(ruta: string, href: string, config: ConfigSubmarca): boolean {
  if (ruta === href) return true;
  return href === config.directorio && ruta.startsWith(`${href}/`) && ruta !== `${href}/registro`;
}
