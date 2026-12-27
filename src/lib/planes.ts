// Paquetes de la plataforma tal como se publican en /precios y se citan en
// /terminos. Los límites y módulos son los mismos que aplica la app
// (tabla public.planes en lexyondigital-saas): si cambian allá, se cambian
// aquí. Precios en MXN con IVA incluido (Ley Federal de Protección al
// Consumidor, art. 7 bis); anual = 12 meses con 5 % de descuento.

export type Paquete = {
  clave: "esencial" | "profesional" | "empresarial";
  nombre: string;
  mensual: number;
  anual: number;
  para: string;
  destacado?: boolean;
  resumen: string[];
};

export const DIAS_PRUEBA = 7;
export const DESCUENTO_ANUAL = 5;

export const PAQUETES: Paquete[] = [
  {
    clave: "esencial",
    nombre: "Esencial",
    mensual: 289,
    anual: 3295,
    para: "Para el negocio que atiende y agenda por WhatsApp.",
    resumen: [
      "1 usuario y 1 número de WhatsApp",
      "Agente de IA 24/7: 300 créditos de IA al mes",
      "Calendario con 1 profesional y Google Calendar",
      "Recordatorio automático de citas",
      "5 automatizaciones activas",
      "CRM con 300 contactos e importación CSV",
      "Pipeline de ventas (1 embudo)",
      "Dashboard y 3 reportes",
      "1 página web con IA",
    ],
  },
  {
    clave: "profesional",
    nombre: "Profesional",
    mensual: 449,
    anual: 5119,
    destacado: true,
    para: "Para el negocio con equipo de ventas y agenda compartida.",
    resumen: [
      "3 usuarios con permisos por agente",
      "Agente de IA 24/7: 500 créditos de IA al mes",
      "Calendario con 3 profesionales",
      "CRM con 1,000 contactos y Google Sheets",
      "Pipeline de ventas con tareas (2 embudos)",
      "Campañas por WhatsApp y por correo",
      "25 automatizaciones activas",
      "Dashboard y 5 reportes",
      "2 páginas web con IA",
    ],
  },
  {
    clave: "empresarial",
    nombre: "Empresarial",
    mensual: 1399,
    anual: 15949,
    para: "Para la empresa que automatiza, hace campañas y trabaja en campo.",
    resumen: [
      "10 usuarios y 2 números de WhatsApp",
      "Agente de IA 24/7: 5,000 créditos de IA al mes",
      "Modelo avanzado de IA para el agente (Qwen Plus o Terra)",
      "Calendario con 20 profesionales",
      "CRM con 2,500 contactos",
      "50 automatizaciones activas y webhooks",
      "Campañas por WhatsApp, correo y llamadas con IA",
      "Imágenes y anuncios con IA",
      "Estrategias y video con IA",
      "Mapas para equipos de campo",
      "Anuncios de Meta y voz de la marca",
      "Dashboard, 10 reportes y auditoría",
    ],
  },
];

// Valor por paquete, en el orden de PAQUETES. true/false = incluido o no;
// texto = el límite o la variante.
export type Fila = { concepto: string; valores: [string | boolean, string | boolean, string | boolean] };
export type Grupo = { titulo: string; filas: Fila[] };

export const COMPARATIVA: Grupo[] = [
  {
    titulo: "Capacidad",
    filas: [
      { concepto: "Usuarios", valores: ["1", "3", "10"] },
      { concepto: "Contactos", valores: ["300", "1,000", "2,500"] },
      { concepto: "Números de WhatsApp", valores: ["1", "1", "2"] },
    ],
  },
  {
    titulo: "Atención por WhatsApp",
    filas: [
      { concepto: "Bandeja de conversaciones compartida", valores: [true, true, true] },
      { concepto: "Imágenes, videos y documentos en el chat", valores: [true, true, true] },
      { concepto: "Plantillas de WhatsApp aprobadas por Meta", valores: [true, true, true] },
      { concepto: "Asignación de conversaciones y permisos por agente", valores: [false, true, true] },
    ],
  },
  {
    titulo: "Agente de inteligencia artificial",
    filas: [
      { concepto: "Respuestas del agente al mes", valores: ["300", "500", "5,000"] },
      { concepto: "Nivel de IA incluido", valores: ["Estándar", "Estándar", "Estándar y Avanzada"] },
      { concepto: "Modelo avanzado (Qwen Plus o Terra)", valores: ["Complemento", "Complemento", "Incluido"] },
      { concepto: "Base de conocimiento (PDF y sitio web)", valores: ["1 fuente", "3 fuentes", "10 fuentes"] },
      { concepto: "Agenda, reagenda y cancela citas", valores: [true, true, true] },
    ],
  },
  {
    titulo: "Calendario y citas",
    filas: [
      { concepto: "Profesionales con agenda propia", valores: ["1", "3", "20"] },
      { concepto: "Sincronización con Google Calendar", valores: [true, true, true] },
      { concepto: "Bloqueos de horario y vacaciones", valores: [true, true, true] },
      { concepto: "Recordatorios automáticos de cita", valores: ["24 h antes", "Configurables", "Configurables"] },
    ],
  },
  {
    titulo: "CRM y ventas",
    filas: [
      { concepto: "Etiquetas, campos personalizados e importación CSV", valores: [true, true, true] },
      { concepto: "Importar y exportar con Google Sheets", valores: [false, true, true] },
      { concepto: "Pipeline de oportunidades y tareas", valores: ["1 embudo", "2 embudos", "Ilimitados"] },
      { concepto: "Mapas para equipos de campo y cobranza", valores: [false, false, true] },
    ],
  },
  {
    titulo: "Reportes",
    filas: [
      { concepto: "Dashboard general", valores: [true, true, true] },
      { concepto: "Reportes configurables", valores: ["3", "5", "10"] },
      { concepto: "Dashboard de automatizaciones", valores: [false, true, true] },
      { concepto: "Estadísticas de llamadas y bitácora de auditoría", valores: [false, false, true] },
    ],
  },
  {
    titulo: "Marketing y automatización",
    filas: [
      { concepto: "Automatizaciones activas", valores: ["5", "25", "50"] },
      { concepto: "Webhooks hacia otros sistemas", valores: [false, false, true] },
      { concepto: "Campañas por WhatsApp", valores: [false, true, true] },
      { concepto: "Campañas por correo", valores: [false, true, true] },
      { concepto: "Agentes de voz y campañas de llamadas", valores: [false, false, "Con saldo"] },
      { concepto: "Imágenes y anuncios con IA", valores: [false, false, "Con créditos"] },
      { concepto: "Estrategias y video con IA", valores: [false, false, "Con saldo"] },
      { concepto: "Anuncios de Meta: ver y gestionar campañas", valores: [false, false, true] },
      { concepto: "Tendencias del sector", valores: ["Sin costo", "Sin costo", "Sin costo"] },
      { concepto: "Páginas web con IA", valores: ["1", "2", "3 + dominio propio"] },
    ],
  },
];

// Con IVA incluido. En el plan anual cada extra cuesta 12 meses con el mismo
// 5 % de descuento.
export const EXTRAS: { concepto: string; precio: string }[] = [
  { concepto: "Usuario adicional", precio: "$149 al mes" },
  { concepto: "1,000 contactos adicionales", precio: "$114 al mes" },
  { concepto: "1,000 créditos de IA adicionales (agente, imágenes y análisis de documentos)", precio: "$299 al mes" },
  { concepto: "Modelo avanzado del agente (Qwen Plus o Terra): respuestas más completas", precio: "$100 al mes" },
  { concepto: "10 GB adicionales para documentos", precio: "$39 al mes" },
  { concepto: "50 GB adicionales para documentos", precio: "$189 al mes" },
];

// Lo que tiene costo variable se paga con saldo prepago en dólares: el
// cliente recarga y cada uso se descuenta. Precios en USD + IVA, convertidos
// de la propuesta en pesos (tipo de cambio ~18.7) y redondeados.
export const CONSUMO_USD: { concepto: string; precio: string }[] = [
  { concepto: "Minuto de llamada con agente de voz", precio: "$0.35" },
  { concepto: "Quitar el fondo de una imagen (editor de video)", precio: "$0.05" },
  { concepto: "Video con IA, clip de 5 o 10 segundos", precio: "Según modelo" },
  { concepto: "Respuesta del agente fuera de la bolsa del plan", precio: "Según modelo" },
  { concepto: "Estrategia de contenido con IA", precio: "$0.50" },
  { concepto: "Voz de la marca diseñada con IA (una vez)", precio: "$1.00" },
  { concepto: "Voz de la marca clonada de una grabación (una vez)", precio: "$2.00" },
];

// Montos de recarga que ofrece la app (Configuración → saldo), en USD.
export const RECARGAS_USD = [10, 25, 50, 100];

export function pesos(monto: number) {
  return `$${monto.toLocaleString("es-MX")}`;
}
