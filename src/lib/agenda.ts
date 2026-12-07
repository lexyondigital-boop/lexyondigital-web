// Agenda de LexyonDigital en /agenda. La disponibilidad y las reservas
// viven en la plataforma (app.lexyondigital.com.mx, /api/reservar/<slug>):
// esta web solo pinta y llama a ese servicio desde el navegador de quien
// visita. La plataforma solo lo acepta desde los dominios autorizados en
// Calendarios → Agenda pública (ahí debe estar www.lexyondigital.com.mx).
//
// Las funciones de calendario son las mismas de
// lexyondigital-saas/src/lib/agenda-abierta-reglas.ts (repos separados).

export const AGENDA_SLUG = "lexyondigital";
export const URL_API_AGENDA = `https://app.lexyondigital.com.mx/api/reservar/${AGENDA_SLUG}`;

export type TipoCita = { id: string; nombre: string; duracion_minutos: number; precio_mxn: number | null; nota: string | null };
export type CampoAgenda = {
  clave: string;
  etiqueta: string;
  tipo: string;
  valor: string;
  requerido: boolean;
  soloLectura: boolean;
  opciones?: string[];
};
export type InfoAgenda = {
  negocio: string;
  apariencia: {
    titulo: string;
    mensajeBienvenida: string | null;
    mensajeFinal: string | null;
    avisoPrivacidadUrl: string | null;
    avisoPrivacidadTexto: string | null;
  };
  profesional: { nombre: string; especialidad: string | null };
  tipos: TipoCita[];
  campos: CampoAgenda[];
  zona: string;
  hoy: string;
  diasMaximos: number;
  captcha: boolean;
};
export type ResultadoReserva = {
  fecha: string;
  hora_inicio: string;
  hora_fin: string;
  inicio_utc: string;
  fin_utc: string;
  tipo: string | null;
  profesional: string;
  negocio: string;
};

function sumarDias(fecha: string, dias: number): string {
  const d = new Date(`${fecha}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + dias);
  return d.toISOString().slice(0, 10);
}

function sumarMeses(mes: string, n: number): string {
  const [a, m] = mes.split("-").map(Number);
  return new Date(Date.UTC(a, m - 1 + n, 1)).toISOString().slice(0, 7);
}

// Celdas de un mes empezando en lunes: null = hueco antes del día 1.
export function celdasDelMes(mes: string): (string | null)[] {
  const [a, m] = mes.split("-").map(Number);
  const hueco = (new Date(Date.UTC(a, m - 1, 1)).getUTCDay() + 6) % 7;
  const dias = new Date(Date.UTC(a, m, 0)).getUTCDate();
  const celdas: (string | null)[] = Array.from({ length: hueco }, () => null);
  for (let d = 1; d <= dias; d++) celdas.push(`${mes}-${String(d).padStart(2, "0")}`);
  return celdas;
}

export function mesesNavegables(hoy: string, diasMaximos: number): string[] {
  const ultimo = sumarDias(hoy, diasMaximos).slice(0, 7);
  const meses: string[] = [];
  for (let m = hoy.slice(0, 7); m <= ultimo && meses.length < 12; m = sumarMeses(m, 1)) meses.push(m);
  return meses;
}

// "jueves, 3 de diciembre" -> "Jueves, 3 de diciembre".
export function etiquetaFecha(fecha: string, opciones: Intl.DateTimeFormatOptions): string {
  const t = new Date(`${fecha}T12:00:00Z`).toLocaleDateString("es-MX", { timeZone: "UTC", ...opciones });
  return t.charAt(0).toUpperCase() + t.slice(1);
}

const sinAcentos = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

// ?tipo=taller -> el tipo de cita cuyo nombre lo contenga ("Taller gratis").
export function tipoPorNombre(tipos: TipoCita[], buscado: string | undefined): string {
  if (tipos.length === 1) return tipos[0].id;
  if (!buscado) return "";
  const b = sinAcentos(buscado);
  return tipos.find((t) => sinAcentos(t.nombre).includes(b))?.id ?? "";
}

function formatoCalendario(iso: string): string {
  return new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

export type EventoCalendario = { titulo: string; inicioUtc: string; finUtc: string; detalles?: string };

export function enlaceGoogleCalendar(e: EventoCalendario): string {
  const q = new URLSearchParams({
    action: "TEMPLATE",
    text: e.titulo,
    dates: `${formatoCalendario(e.inicioUtc)}/${formatoCalendario(e.finUtc)}`,
    ...(e.detalles ? { details: e.detalles } : {}),
  });
  return `https://calendar.google.com/calendar/render?${q}`;
}

function textoIcs(t: string): string {
  return t.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
}

export function archivoIcs(e: EventoCalendario, uid: string, ahoraIso: string): string {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//LexyonDigital//Agenda//ES",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${formatoCalendario(ahoraIso)}`,
    `DTSTART:${formatoCalendario(e.inicioUtc)}`,
    `DTEND:${formatoCalendario(e.finUtc)}`,
    `SUMMARY:${textoIcs(e.titulo)}`,
    ...(e.detalles ? [`DESCRIPTION:${textoIcs(e.detalles)}`] : []),
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

// "America/Mexico_City" -> "Ciudad de México" (la zona la configura la
// cuenta en la plataforma; aquí solo se nombra).
const NOMBRES_ZONA: Record<string, string> = {
  "America/Mexico_City": "Ciudad de México",
  "America/Cancun": "Cancún",
  "America/Tijuana": "Tijuana",
  "America/Hermosillo": "Hermosillo",
  "America/Bogota": "Bogotá",
  "Europe/Madrid": "Madrid",
};

export function etiquetaZona(zona: string): string {
  return NOMBRES_ZONA[zona] ?? zona.split("/").pop()!.replace(/_/g, " ");
}
