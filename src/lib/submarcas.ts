import type { Tema } from "@/context/ThemeContext";
import { URL_WHATSAPP } from "@/lib/sitio";

// Sub-marcas con su propio look dentro del sitio: tema fijo (sin selector),
// logo "LexyonLegal" / "LexyonContable", menú y pie de página propios.
//   Legal:  todo /abogados (y /servicios/asesoria-legal)  -> tema Negro (naranja)
//   Contable: todo /contadores (y /servicios/contabilidad) -> Blanco tornasol (turquesa)
export type Submarca = "legal" | "contable";

export type IconoMenu = "blog" | "libro" | "pergamino" | "edificio";

export type EnlaceMenu = {
  href: string;
  label: string;
  externo?: boolean; // se abre en pestaña nueva
  icono?: IconoMenu;
  oculto?: boolean; // listo pero sin mostrar todavía
};

export type ItemMenu = EnlaceMenu | { label: string; hijos: EnlaceMenu[] };

export function esGrupo(item: ItemMenu): item is { label: string; hijos: EnlaceMenu[] } {
  return "hijos" in item;
}

// Menú sin lo oculto (y sin grupos que se queden vacíos).
export function menuVisible(menu: ItemMenu[]): ItemMenu[] {
  return menu.flatMap((item): ItemMenu[] => {
    if (!esGrupo(item)) return item.oculto ? [] : [item];
    const hijos = item.hijos.filter((h) => !h.oculto);
    return hijos.length ? [{ ...item, hijos }] : [];
  });
}

export type ConfigSubmarca = {
  nombre: string; // nombre de la sub-marca, tal cual va en el logo
  tema: Tema;
  inicio: string;
  directorio: string;
  menu: ItemMenu[];
  whatsapp: string;
  // "Próximamente" de los planes Despacho: avísame por WhatsApp.
  whatsappPlanes: string;
  // Pie de página propio.
  descripcion: string;
  correo: string;
};

const SEMANARIO = "https://sjf.scjn.gob.mx/SJFHome/home";
const DOF = "https://dof.gob.mx";
const SAT = "https://www.sat.gob.mx";

// Los mensajes de WhatsApp conservan "LexyonDigital Legal/Contable": es la
// frase con la que el agente reconoce la línea.
const wa = (texto: string) => `${URL_WHATSAPP}?text=${encodeURIComponent(texto)}`;

export const SUBMARCAS: Record<Submarca, ConfigSubmarca> = {
  legal: {
    nombre: "LexyonLegal",
    tema: "negro",
    inicio: "/abogados",
    directorio: "/abogados",
    menu: [
      { href: "/abogados", label: "Buscar abogado" },
      // A los planes, no al formulario: el profesional elige plan primero y
      // de ahí pasa al registro (ver Precios.tsx).
      { href: "/abogados/precios#profesionales", label: "¿Eres abogado?" },
      {
        label: "Centro jurídico",
        hijos: [
          { href: "/blog", label: "Blog", icono: "blog", oculto: true },
          { href: SEMANARIO, label: "Semanario", icono: "libro", externo: true },
          { href: DOF, label: "DOF", icono: "pergamino", externo: true },
        ],
      },
      { href: "/abogados/precios", label: "Precios" },
    ],
    whatsapp: wa("Hola, me interesa LexyonDigital Legal."),
    whatsappPlanes: wa("Hola, LexyonDigital Legal. Soy abogado y quiero que me avisen cuando estén los planes Despacho."),
    descripcion:
      "Directorio de abogados con cédula profesional revisada en todo México. Encuentra al abogado que necesitas por estado y especialidad y escríbele sin costo.",
    correo: "abogados@lexyondigital.com.mx",
  },
  contable: {
    nombre: "LexyonContable",
    tema: "tornasol-claro",
    inicio: "/contadores",
    directorio: "/contadores",
    menu: [
      { href: "/contadores", label: "Buscar contador" },
      // A los planes, no al formulario (ver el menú de legal).
      { href: "/contadores/precios#profesionales", label: "¿Eres contador?" },
      {
        label: "Centro fiscal",
        hijos: [
          { href: "/blog", label: "Blog", icono: "blog", oculto: true },
          { href: SAT, label: "SAT", icono: "edificio", externo: true },
          { href: DOF, label: "DOF", icono: "pergamino", externo: true },
        ],
      },
      { href: "/contadores/precios", label: "Precios" },
    ],
    whatsapp: wa("Hola, me interesa LexyonDigital Contable."),
    whatsappPlanes: wa("Hola, LexyonDigital Contable. Soy contador y quiero que me avisen cuando estén los planes Despacho."),
    descripcion:
      "Directorio de contadores con cédula profesional revisada en todo México. Encuentra al contador que necesitas por estado y especialidad y escríbele sin costo.",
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
// perfiles (/abogados/ana-lopez-merida), no en registro ni precios.
export function enlaceActivo(ruta: string, href: string, config: ConfigSubmarca): boolean {
  if (ruta === href) return true;
  if (href !== config.directorio || !ruta.startsWith(`${href}/`)) return false;
  return !["registro", "precios", "privacidad"].includes(ruta.slice(href.length + 1).split("/")[0]);
}
