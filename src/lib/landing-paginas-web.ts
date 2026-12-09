import { URL_WHATSAPP } from "@/lib/sitio";

// Planes de páginas web (landing /servicios/paginas-web-seo). Precios en MXN
// con IVA incluido, los mismos de la propuesta comercial y de la sección 4.1
// de los Términos. Si cambian aquí, cámbialos también allá.
//
// Regla Profeco: el precio TOTAL va siempre a la vista; el «equivale a» es
// secundario. Los pagos a 3 y 6 meses cuestan más que de contado, así que no
// se anuncian como «meses sin intereses».

export type Tamano = "landing" | "negocio" | "pro";

export type PlanPagina = {
  clave: string;
  tamano: Tamano;
  modalidad: "todo_en_uno" | "pago_unico" | "express";
  nombre: string;
  destacado?: boolean;
  precioPrincipal: string;
  detallePrecio: string;
  otrasFormas: string[];
  incluye: string[];
};

const BASE: Record<Tamano, { nombre: string; incluye: string[] }> = {
  landing: {
    nombre: "Landing",
    incluye: ["Página de una sola sección, enfocada en vender", "3 propuestas de diseño para elegir", "2 rondas de cambios", "Botón de WhatsApp y formulario de contacto"],
  },
  negocio: {
    nombre: "Sitio Negocio",
    incluye: ["Sitio de hasta 5 secciones", "3 propuestas de diseño para elegir", "3 rondas de cambios", "Blog y SEO básico para aparecer en Google", "Botón de WhatsApp y formulario de contacto"],
  },
  pro: {
    nombre: "Sitio Pro",
    incluye: ["Sitio de hasta 10 secciones", "3 propuestas de diseño para elegir", "3 rondas de cambios", "Agenda en línea, catálogo y pagos en línea", "Blog y SEO básico para aparecer en Google"],
  },
};

const COMUN = ["Adaptado a celular", "Dominio y hosting el primer año"];
const CON_PLATAFORMA = ["Agente de IA en tu WhatsApp: 300 respuestas al mes", "Agenda, pipeline de ventas y contactos (plan Esencial)"];

export const PLANES_TODO_EN_UNO: PlanPagina[] = [
  { tamano: "landing", anual: "$6,290", equivale: "$524", mensual: "$549", totalMensual: "$6,588" },
  { tamano: "negocio", anual: "$8,990", equivale: "$749", mensual: "$779", totalMensual: "$9,348" },
  { tamano: "pro", anual: "$12,990", equivale: "$1,083", mensual: "$1,129", totalMensual: "$13,548" },
].map((p) => ({
  clave: `${p.tamano}_todo_en_uno`,
  tamano: p.tamano as Tamano,
  modalidad: "todo_en_uno" as const,
  nombre: BASE[p.tamano as Tamano].nombre,
  destacado: p.tamano === "negocio",
  precioPrincipal: p.anual,
  detallePrecio: `al año, en un solo pago (equivale a ${p.equivale} al mes)`,
  otrasFormas: [`O ${p.mensual} al mes durante 12 meses (total ${p.totalMensual})`],
  incluye: [...BASE[p.tamano as Tamano].incluye, ...COMUN, ...CON_PLATAFORMA],
}));

export const PLANES_PAGO_UNICO: PlanPagina[] = [
  { tamano: "landing", contado: "$4,990", doce: "$429", totalDoce: "$5,148", tres: "$5,990", seis: "$6,690" },
  { tamano: "negocio", contado: "$7,990", doce: "$679", totalDoce: "$8,148", tres: "$9,590", seis: "$10,790" },
  { tamano: "pro", contado: "$12,990", doce: "$1,099", totalDoce: "$13,188", tres: "$15,190", seis: "$17,090" },
].map((p) => ({
  clave: `${p.tamano}_pago_unico`,
  tamano: p.tamano as Tamano,
  modalidad: "pago_unico" as const,
  nombre: BASE[p.tamano as Tamano].nombre,
  destacado: p.tamano === "negocio",
  precioPrincipal: p.contado,
  detallePrecio: "de contado, una sola vez",
  otrasFormas: [
    `12 pagos mensuales de ${p.doce} (total ${p.totalDoce})`,
    `A 3 meses con tarjeta de crédito: total ${p.tres}`,
    `A 6 meses con tarjeta de crédito: total ${p.seis}`,
  ],
  incluye: [...BASE[p.tamano as Tamano].incluye, ...COMUN, "La página es tuya", "Renovación de dominio y hosting: $1,190 al año desde el segundo año"],
}));

// Página Express: plantilla por giro adaptada con IA, sin diseñador (el
// equipo solo revisa y publica). Sin plataforma y sin dominio, para que no
// compita con Landing y Sitio Negocio. Comisión fija: $100 y $200. Ver la hoja de
// precios (pestaña Páginas web) y la sección 4.1 de los Términos.
const EXPRESS_COMUN = ["2 propuestas de diseño para elegir", "1 ronda de cambios", "Botón de WhatsApp y formulario de contacto", "Adaptado a celular", "Hosting el primer año", "La página es tuya"];
const EXPRESS_NO_INCLUYE = "No incluye dominio, diseño a la medida ni agente de IA";

export const PLANES_EXPRESS: PlanPagina[] = [
  {
    clave: "landing_express",
    tamano: "landing",
    modalidad: "express",
    nombre: "Landing Express",
    precioPrincipal: "$899",
    detallePrecio: "de contado, una sola vez",
    otrasFormas: ["Lista en 3 días hábiles después de recibir tu contenido"],
    incluye: ["Página de una sola sección", "Plantilla de tu giro, adaptada con IA (sin diseñador)", ...EXPRESS_COMUN, "Renovación del hosting: $490 al año desde el segundo año", EXPRESS_NO_INCLUYE],
  },
  {
    clave: "sitio_express",
    tamano: "negocio",
    modalidad: "express",
    nombre: "Sitio Express",
    precioPrincipal: "$1,499",
    detallePrecio: "de contado, una sola vez",
    otrasFormas: ["Listo en 5 días hábiles después de recibir tu contenido"],
    incluye: ["Sitio de hasta 5 secciones", "Plantilla de tu giro, adaptada con IA (sin diseñador)", ...EXPRESS_COMUN, "Renovación del hosting: $490 al año desde el segundo año", EXPRESS_NO_INCLUYE],
  },
];

const ETIQUETA_MODALIDAD: Record<PlanPagina["modalidad"], string> = { todo_en_uno: "Todo en uno", pago_unico: "pago único", express: "Express" };

// Botones «Quiero más información»: abren el WhatsApp de LexyonDigital con un
// mensaje que menciona «LexyonDigital» (así el agente sabe la línea) y el plan.
export function enlaceWhatsappPagina(plan?: PlanPagina): string {
  const texto = plan
    ? plan.modalidad === "express"
      ? `Hola LexyonDigital, quiero más información de la página web ${plan.nombre}.`
      : `Hola LexyonDigital, quiero más información de la página web ${plan.nombre} (${ETIQUETA_MODALIDAD[plan.modalidad]}).`
    : "Hola LexyonDigital, quiero más información de sus páginas web.";
  return `${URL_WHATSAPP}?text=${encodeURIComponent(texto)}`;
}
