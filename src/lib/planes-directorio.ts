// «Qué incluye cada plan» de /abogados/precios, /contadores/precios y
// /salud/precios. Mismos límites y módulos que la tabla public.planes de
// lexyondigital-saas: si cambian allá, se cambian aquí.
//  - Abogados y contadores: Directorio, Esencial, Despacho Pro, Despacho IA.
//    El Esencial de un abogado trae Expedientes y el de un contador, Contable
//    (con alertas por campanita y correo); los recordatorios por WhatsApp
//    son desde Despacho Pro.
//  - Salud: Directorio, Esencial, Profesional, Empresarial.
import type { TipoDirectorio } from "@/lib/directorio";

type Valor = string | boolean;
export type FilaComparativa = { concepto: string; valores: Valor[] };
export type GrupoComparativa = { titulo: string; filas: FilaComparativa[] };

export function columnasQueIncluye(tipo: TipoDirectorio): string[] {
  return tipo === "salud" ? ["Directorio", "Esencial", "Profesional", "Empresarial"] : ["Directorio", "Esencial", "Despacho Pro", "Despacho IA"];
}

export function comparativaDirectorio(tipo: TipoDirectorio): GrupoComparativa[] {
  const salud = tipo === "salud";
  const legal = tipo === "legal";
  // Columnas 2 a 4: en salud Esencial/Profesional/Empresarial; en despachos
  // Esencial/Despacho Pro/Despacho IA. Los límites de Despacho Pro son los de
  // Profesional; los de Despacho IA, los suyos.
  const tope = salud
    ? { usuarios: ["1", "3", "10"], contactos: ["300", "1,000", "2,500"], whatsapp: ["1", "1", "2"], respuestas: ["300", "500", "5,000"], fuentes: ["1", "3", "10"], profesionales: ["1", "3", "20"] }
    : { usuarios: ["1", "3", "5"], contactos: ["300", "1,000", "2,500"], whatsapp: ["1", "1", "1"], respuestas: ["300", "500", "1,500"], fuentes: ["1", "3", "5"], profesionales: ["1", "3", "5"] };

  const grupos: GrupoComparativa[] = [
    {
      titulo: "Directorio",
      filas: [
        { concepto: "Perfil público con cédula verificada", valores: [true, true, true, true] },
        { concepto: "Solicitudes del público a tu correo", valores: [true, true, true, true] },
        { concepto: "Reseñas y calificaciones en tu perfil", valores: [true, true, true, true] },
      ],
    },
    {
      titulo: "Capacidad",
      filas: [
        { concepto: "Usuarios", valores: ["1", ...tope.usuarios] },
        { concepto: "Contactos", valores: ["50", ...tope.contactos] },
        { concepto: "Números de WhatsApp", valores: [false, ...tope.whatsapp] },
        ...(salud ? [] : [{ concepto: "Espacio para documentos (o tu Google Drive, sin tope)", valores: [false, "5 GB", "15 GB", "30 GB"] as Valor[] }]),
      ],
    },
    {
      titulo: "Atención por WhatsApp e IA",
      filas: [
        { concepto: "Bandeja de conversaciones de WhatsApp", valores: [false, true, true, true] },
        { concepto: salud ? "Créditos de IA al mes" : "Créditos de IA al mes (asistente y análisis de documentos)", valores: [false, ...tope.respuestas] },
        { concepto: "Nivel de IA incluido", valores: [false, "Estándar", "Estándar", "Estándar y Avanzada"] },
        { concepto: "Base de conocimiento (PDF y sitio web)", valores: [false, `${tope.fuentes[0]} fuente`, `${tope.fuentes[1]} fuentes`, `${tope.fuentes[2]} fuentes`] },
      ],
    },
    {
      titulo: "Agenda y ventas",
      filas: [
        { concepto: "Profesionales con agenda propia y Google Calendar", valores: [false, ...tope.profesionales] },
        { concepto: "Reservas desde tu página (agenda pública)", valores: [false, true, true, true] },
        { concepto: "Pipeline de ventas", valores: [false, "1 embudo", "2 embudos", "Ilimitados"] },
        { concepto: "Campañas por WhatsApp y por correo", valores: [false, false, true, true] },
        { concepto: "Importar y exportar con Google Sheets", valores: [false, false, true, true] },
        { concepto: "Automatizaciones activas", valores: [false, "5", "25", "50"] },
        { concepto: "Reportes configurables", valores: [false, "3", "5", "10"] },
        { concepto: "Páginas web con IA", valores: [false, "1", "2", "3"] },
      ],
    },
  ];

  if (salud) {
    grupos.push({
      titulo: "Expediente clínico",
      filas: [
        { concepto: "Expediente clínico según la NOM-004 (historia clínica, notas y recetas)", valores: [false, true, true, true] },
        { concepto: "Consentimiento informado con firma del paciente", valores: [false, false, true, true] },
        { concepto: "Bitácora de accesos al expediente", valores: [false, false, false, true] },
      ],
    });
  } else {
    grupos.push({
      titulo: legal ? "Tu despacho" : "Tu despacho contable",
      filas: legal
        ? [
            { concepto: "Expedientes, audiencias y términos con alertas por campanita y correo", valores: [false, true, true, true] },
            { concepto: "Contratos y honorarios", valores: [false, true, true, true] },
            { concepto: "Plantillas de documentos con tu membrete (Word y PDF)", valores: [false, true, true, true] },
            { concepto: "Analizar demandas y otros documentos con IA (con créditos)", valores: [false, true, true, true] },
            { concepto: "Recordatorios por WhatsApp a tus clientes de sus audiencias", valores: [false, false, true, true] },
            { concepto: "El asistente le dice a cada cliente cómo va su asunto", valores: [false, false, false, true] },
            { concepto: "Resumen con IA de cada expediente", valores: [false, false, false, true] },
          ]
        : [
            { concepto: "Clientes fiscales, declaraciones y calendario del SAT con alertas por campanita y correo", valores: [false, true, true, true] },
            { concepto: "Igualas y estado de cuenta", valores: [false, true, true, true] },
            { concepto: "Recordatorios por WhatsApp a tus clientes de declaraciones e iguala", valores: [false, false, true, true] },
            { concepto: "El asistente le dice a cada cliente cómo van sus declaraciones y su iguala", valores: [false, false, false, true] },
          ],
    });
  }

  grupos.push({
    titulo: "Marketing",
    filas: [
      { concepto: "Tendencias de tu sector", valores: [false, "Sin costo", "Sin costo", "Sin costo"] },
      { concepto: "Imágenes, anuncios y video con IA", valores: [false, false, false, "Con créditos"] },
      { concepto: "Estrategias de contenido con IA", valores: [false, false, false, "Con saldo"] },
      { concepto: "Anuncios de Meta: ver y gestionar campañas", valores: [false, false, false, true] },
      { concepto: "Agentes de voz y llamadas con IA", valores: [false, false, false, "Con saldo"] },
    ],
  });
  return grupos;
}
