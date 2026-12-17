import { URL_WHATSAPP } from "@/lib/sitio";

// Planes de páginas web (landing /servicios/paginas-web-seo). Precios en MXN
// con IVA incluido, los mismos de la hoja de precios (pestaña Planes páginas)
// y de la sección 4.1 de los Términos. Si cambian aquí, cámbialos también allá.
//
// Solo tres planes y Cotizar: Landing Express (pago único, sin agente),
// Landing Todo en uno y Sitio Negocio Todo en uno (página + plan Esencial).
// Sitio Pro, tiendas y proyectos a la medida se cotizan por WhatsApp.
//
// Se anuncian por mensualidad (como la competencia), pero con la regla
// Profeco: el precio TOTAL de los 12 pagos va justo debajo y la opción de un
// solo pago también se ve. Los 12 pagos cuestan más que de contado, así que no
// se anuncian como «meses sin intereses».

export type PlanPagina = {
  clave: string;
  // Color de la tarjeta (mismos tonos que los brochures de Canva).
  color: "ambar" | "rosa" | "turquesa";
  nombre: string;
  etiqueta: string;
  destacado?: boolean;
  // Mensualidad, en grande, con «al mes» al lado.
  precioPrincipal: string;
  // Total de los 12 pagos (siempre a la vista).
  detallePrecio: string;
  // Precio en un solo pago, para los datos estructurados.
  precioUnPago: number;
  otrasFormas: string[];
  incluye: string[];
  noIncluye?: string;
};

export const ENTREGA = "Lista en máximo 10 días hábiles después de recibir tu contenido";

// Promoción por tiempo limitado (Profeco: siempre con vigencia a la vista).
export const PROMO_VIGENCIA = "31 de enero de 2027";
export const PROMO_TITULO = "Por tiempo limitado: configuramos tu dominio y Google Analytics sin costo";
export const PROMO_TEXTO = `Conectamos tu dominio (el incluido o uno que ya tengas) y dejamos listo Google Analytics para que veas cuántas personas visitan tu página. Aplica en los tres planes contratados hasta el ${PROMO_VIGENCIA}.`;

const PLATAFORMA = [
  "Agente de IA en tu WhatsApp: 300 créditos de IA al mes",
  "Agenda con Google Calendar y recordatorios",
  "CRM con 300 contactos y pipeline de ventas",
];

export const PLANES_PAGINAS: PlanPagina[] = [
  {
    clave: "landing_express",
    color: "ambar",
    nombre: "Landing Express",
    etiqueta: "Solo página",
    precioPrincipal: "$199",
    detallePrecio: "durante 12 meses · total $2,388",
    precioUnPago: 1599,
    otrasFormas: ["O $1,599 de contado: ahorras $789", ENTREGA],
    incluye: [
      "Página de una sola sección, enfocada en vender",
      "Plantilla de tu giro adaptada con IA por nuestro equipo",
      "2 propuestas de diseño para elegir",
      "2 rondas de cambios",
      "Botón de WhatsApp y formulario de contacto",
      "Adaptada a celular",
      "Dominio y hosting el primer año",
      "El dominio es tuyo: se registra a tu nombre",
      "Segundo año: dominio y hosting por $790 al año",
    ],
    noIncluye: "No incluye agente de IA: lo sumas cuando quieras con el plan Esencial desde $289 al mes.",
  },
  {
    clave: "landing_todo_en_uno",
    color: "rosa",
    nombre: "Landing Todo en uno",
    etiqueta: "Página + agente de IA",
    destacado: true,
    precioPrincipal: "$499",
    detallePrecio: "durante 12 meses · total $5,988",
    precioUnPago: 5799,
    otrasFormas: ["O $5,799 en un solo pago anual: ahorras $189", ENTREGA],
    incluye: [
      "Página de una sola sección, enfocada en vender",
      "Hecha por un diseñador: 3 propuestas para elegir",
      "2 rondas de cambios",
      "Botón de WhatsApp y formulario de contacto",
      "Adaptada a celular",
      "Dominio y hosting incluidos",
      ...PLATAFORMA,
      "El dominio es tuyo: se registra a tu nombre",
      "Segundo año: sigue todo por $289 al mes, o solo dominio y hosting por $790 al año",
    ],
  },
  {
    clave: "sitio_negocio_todo_en_uno",
    color: "turquesa",
    nombre: "Sitio Negocio Todo en uno",
    etiqueta: "Sitio + agente de IA",
    precioPrincipal: "$779",
    detallePrecio: "durante 12 meses · total $9,348",
    precioUnPago: 8990,
    otrasFormas: ["O $8,990 en un solo pago anual: ahorras $358", ENTREGA],
    incluye: [
      "Sitio de hasta 5 secciones",
      "Hecho por un diseñador: 3 propuestas para elegir",
      "3 rondas de cambios",
      "Blog y SEO básico para aparecer en Google",
      "Botón de WhatsApp y formulario de contacto",
      "Adaptado a celular",
      "Dominio y hosting incluidos",
      ...PLATAFORMA,
      "El dominio es tuyo: se registra a tu nombre",
      "Segundo año: sigue todo por $289 al mes, o solo dominio y hosting por $790 al año",
    ],
  },
];

export const COTIZAR = {
  texto: "Sitio Pro de más de 5 secciones, tienda en línea, catálogo, agenda o pagos en línea, o un proyecto a la medida. Cuéntanos qué necesitas y te mandamos una cotización por escrito.",
};

// Los botones abren el WhatsApp de LexyonDigital con un mensaje que menciona
// «LexyonDigital» (así el agente sabe la línea) y el plan o la cotización.
export function enlaceWhatsappPagina(plan?: PlanPagina): string {
  const texto = plan
    ? `Hola LexyonDigital, quiero más información de la página web ${plan.nombre}.`
    : "Hola LexyonDigital, quiero más información de sus páginas web.";
  return `${URL_WHATSAPP}?text=${encodeURIComponent(texto)}`;
}

export function enlaceWhatsappCotizar(): string {
  return `${URL_WHATSAPP}?text=${encodeURIComponent("Hola LexyonDigital, quiero cotizar una página web a la medida.")}`;
}
