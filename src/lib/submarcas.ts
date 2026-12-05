import type { Tema } from "@/context/ThemeContext";
import { URL_WHATSAPP } from "@/lib/sitio";

// Sub-marcas con su propio look dentro del sitio: tema fijo (sin selector),
// logo "LexyonLegal" / "LexyonContable" y un menú solo
// con lo suyo. El pie de página sigue siendo el general por ahora.
//   Legal:  /servicios/asesoria-legal y todo /abogados  -> tema Negro (naranja)
//   Contable: /servicios/contabilidad y todo /contadores -> Blanco tornasol (turquesa)
export type Submarca = "legal" | "contable";

export type ConfigSubmarca = {
  nombre: string; // nombre de la sub-marca, tal cual va en el logo
  tema: Tema;
  inicio: string;
  directorio: string;
  menu: { href: string; label: string }[];
  whatsapp: string;
  // Pie de página propio.
  descripcion: string;
  correo: string;
};

export const SUBMARCAS: Record<Submarca, ConfigSubmarca> = {
  legal: {
    nombre: "LexyonLegal",
    tema: "negro",
    inicio: "/servicios/asesoria-legal",
    directorio: "/abogados",
    menu: [
      { href: "/servicios/asesoria-legal", label: "Asesoría legal" },
      { href: "/abogados", label: "Buscar abogado" },
      { href: "/abogados/registro", label: "Soy abogado" },
    ],
    // El mensaje conserva "LexyonDigital Legal": es la frase con la que el
    // agente de WhatsApp reconoce la línea.
    whatsapp: `${URL_WHATSAPP}?text=${encodeURIComponent("Hola, me interesa LexyonDigital Legal.")}`,
    descripcion:
      "Respaldo legal para emprendedores y pymes —registro de marca, contratos y aviso de privacidad— y un directorio de abogados con cédula revisada en todo México.",
    correo: "abogados@lexyondigital.com.mx",
  },
  contable: {
    nombre: "LexyonContable",
    tema: "tornasol-claro",
    inicio: "/servicios/contabilidad",
    directorio: "/contadores",
    menu: [
      { href: "/servicios/contabilidad", label: "Contabilidad" },
      { href: "/contadores", label: "Buscar contador" },
      { href: "/contadores/registro", label: "Soy contador" },
    ],
    whatsapp: `${URL_WHATSAPP}?text=${encodeURIComponent("Hola, me interesa LexyonDigital Contable.")}`,
    descripcion:
      "Contabilidad y cumplimiento fiscal para pymes y personas físicas —declaraciones, RESICO y facturación— y un directorio de contadores con cédula revisada en todo México.",
    correo: "contadores@lexyondigital.com.mx",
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
