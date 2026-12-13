import { createClient } from "@supabase/supabase-js";

// Directorio de abogados (LexyonDigital Legal), contadores (LexyonDigital
// Contable) y profesionales de la salud (LexyonSalud). Los perfiles viven
// en la plataforma (lexyondigital-saas,
// tablas directorio_*): aquí se leen con la llave anon, que solo ve los
// perfiles publicados y solo sus columnas públicas. El registro y las
// solicitudes se mandan desde el navegador a la plataforma
// (/api/directorio/registro y /api/directorio/solicitud).

export type TipoDirectorio = "legal" | "contable" | "salud";

export const TIPOS_DIRECTORIO: TipoDirectorio[] = ["legal", "contable", "salud"];

export const URL_API_DIRECTORIO = "https://app.lexyondigital.com.mx/api/directorio";

export const CONFIG_DIRECTORIO: Record<
  TipoDirectorio,
  {
    ruta: string;
    marca: string;
    plural: string;
    singular: string;
    tituloListado: string;
    descripcion: string;
    lineaWhatsapp: string;
    // Cómo se llama el lugar donde atiende: despacho o consultorio.
    negocio: string;
    // A quién atiende: clientes o pacientes.
    clientes: string;
    // Tipo de schema.org del perfil.
    schema: string;
    // Qué trae la prueba de 7 días de esta línea (planes prueba_abogados,
    // prueba_contadores y prueba_salud de la plataforma): solo Esencial, con
    // 100 contactos y 150 respuestas de IA (salud suma el expediente clínico).
    prueba: string;
  }
> = {
  legal: {
    ruta: "/abogados",
    marca: "LexyonLegal",
    plural: "abogados",
    singular: "abogado",
    tituloListado: "Directorio de abogados en México",
    descripcion:
      "Encuentra abogados por estado y especialidad: civil, familiar, mercantil, laboral, penal, marcas y más. Perfiles con cédula profesional revisada.",
    lineaWhatsapp: "LexyonDigital Legal",
    negocio: "despacho",
    clientes: "clientes",
    schema: "Attorney",
    prueba: "7 días de prueba gratis del plan Esencial (100 contactos y 150 respuestas de IA)",
  },
  contable: {
    ruta: "/contadores",
    marca: "LexyonContable",
    plural: "contadores",
    singular: "contador",
    tituloListado: "Directorio de contadores en México",
    descripcion:
      "Encuentra contadores por estado y especialidad: declaraciones, RESICO, nómina, facturación y defensa ante el SAT. Perfiles con cédula profesional revisada.",
    lineaWhatsapp: "LexyonDigital Contable",
    negocio: "despacho",
    clientes: "clientes",
    schema: "AccountingService",
    prueba: "7 días de prueba gratis del plan Esencial (100 contactos y 150 respuestas de IA)",
  },
  salud: {
    ruta: "/salud",
    marca: "LexyonSalud",
    plural: "profesionales de la salud",
    singular: "profesional de la salud",
    tituloListado: "Directorio de profesionales de la salud en México",
    descripcion:
      "Encuentra médicos generales, pediatras, dentistas, psicólogos, nutriólogos y fisioterapeutas por estado. Perfiles con cédula profesional revisada.",
    lineaWhatsapp: "LexyonDigital Salud",
    negocio: "consultorio",
    clientes: "pacientes",
    schema: "MedicalBusiness",
    prueba: "7 días de prueba de Esencial con expediente clínico (100 contactos y 150 respuestas de IA)",
  },
};

export const ESTADOS_MEXICO = [
  "Aguascalientes",
  "Baja California",
  "Baja California Sur",
  "Campeche",
  "Chiapas",
  "Chihuahua",
  "Ciudad de México",
  "Coahuila",
  "Colima",
  "Durango",
  "Estado de México",
  "Guanajuato",
  "Guerrero",
  "Hidalgo",
  "Jalisco",
  "Michoacán",
  "Morelos",
  "Nayarit",
  "Nuevo León",
  "Oaxaca",
  "Puebla",
  "Querétaro",
  "Quintana Roo",
  "San Luis Potosí",
  "Sinaloa",
  "Sonora",
  "Tabasco",
  "Tamaulipas",
  "Tlaxcala",
  "Veracruz",
  "Yucatán",
  "Zacatecas",
] as const;

export const MODALIDADES = { en_linea: "En línea", presencial: "Presencial", ambas: "En línea y presencial" } as const;

export type Especialidad = { clave: string; nombre: string };

export type PerfilPublico = {
  id: string;
  tipo: TipoDirectorio;
  slug: string;
  nombre: string;
  despacho: string | null;
  titulo: string | null;
  descripcion: string | null;
  especialidades: string[];
  estado: string;
  ciudad: string;
  modalidad: keyof typeof MODALIDADES;
  anios_experiencia: number | null;
  sitio_web: string | null;
  cedula_verificada: boolean;
  destacado: boolean;
  // Foto aprobada por el equipo (cuadrada, 600 px, WebP, sin metadatos).
  foto_url: string | null;
  publicado_en: string | null;
  // "directorio" | "despacho" | "despacho_ia": lo mantiene al día el webhook
  // de Stripe en la plataforma. Las redes sociales solo se muestran fuera
  // del plan Directorio (gratis) -- ver redesVisibles.
  plan: "directorio" | "despacho" | "despacho_ia";
  // Promedio y total de las reseñas publicadas (los mantiene la plataforma,
  // migración 20270521000000_directorio_resenas.sql).
  calificacion_promedio: number | string | null;
  calificaciones_total: number;
  redes_sociales: Record<string, string | null> | null;
};

const COLUMNAS =
  "id, tipo, slug, nombre, despacho, titulo, descripcion, especialidades, estado, ciudad, modalidad, anios_experiencia, sitio_web, cedula_verificada, destacado, foto_url, publicado_en, plan, redes_sociales, calificacion_promedio, calificaciones_total";

// Reseña publicada tal como la ve el público: solo el nombre (sin apellido)
// de quien calificó. Los demás datos (apellido, teléfono y correo) solo los
// ve el equipo de LexyonDigital en la plataforma.
export type ResenaPublica = { id: string; nombre: string; estrellas: number; comentario: string | null; publicada_en: string | null };

export async function resenasPublicas(perfilId: string): Promise<ResenaPublica[]> {
  const sb = cliente();
  if (!sb) return [];
  const { data, error } = await sb.rpc("directorio_resenas_publicas", { p_perfil_id: perfilId, p_limite: 50 });
  if (error) return [];
  return ((data ?? []) as ResenaPublica[]).map((r) => ({ ...r, nombre: (r.nombre ?? "").trim().split(/\s+/)[0] || "Anónimo" }));
}

export function promedioDe(p: Pick<PerfilPublico, "calificacion_promedio" | "calificaciones_total">): number | null {
  if (!p.calificaciones_total || p.calificacion_promedio === null || p.calificacion_promedio === undefined) return null;
  const n = Number(p.calificacion_promedio);
  return Number.isFinite(n) ? n : null;
}

// Visibles en el perfil solo mientras la cuenta siga en un plan Despacho:
// si baja al plan Directorio, los iconos se ocultan solos sin borrar lo que
// ya había capturado (el campo se gatea al guardar, en
// lexyondigital-saas/src/lib/mi-directorio.ts).
export function redesVisibles(p: Pick<PerfilPublico, "plan" | "redes_sociales">): { clave: string; url: string }[] {
  if (p.plan === "directorio") return [];
  return Object.entries(p.redes_sociales ?? {})
    .filter((entrada): entrada is [string, string] => Boolean(entrada[1]))
    .map(([clave, url]) => ({ clave, url }));
}

function cliente() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const llave = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !llave) return null;
  return createClient(url, llave, { auth: { persistSession: false } });
}

// Copia del catálogo sembrado en la plataforma (migración
// 20270415000000_directorio.sql), por si la consulta falla: así el
// formulario de registro nunca queda sin especialidades.
const ESPECIALIDADES_RESPALDO: Record<TipoDirectorio, Especialidad[]> = {
  legal: [
    { clave: "civil", nombre: "Civil" },
    { clave: "familiar", nombre: "Familiar" },
    { clave: "mercantil", nombre: "Mercantil" },
    { clave: "laboral", nombre: "Laboral" },
    { clave: "penal", nombre: "Penal" },
    { clave: "amparo", nombre: "Amparo" },
    { clave: "fiscal_legal", nombre: "Fiscal" },
    { clave: "administrativo", nombre: "Administrativo" },
    { clave: "corporativo", nombre: "Corporativo y societario" },
    { clave: "propiedad_intelectual", nombre: "Marcas y propiedad intelectual" },
    { clave: "inmobiliario", nombre: "Inmobiliario" },
    { clave: "migratorio", nombre: "Migratorio" },
    { clave: "datos_tecnologia", nombre: "Protección de datos y tecnología" },
    { clave: "agrario", nombre: "Agrario" },
  ],
  contable: [
    { clave: "contabilidad_general", nombre: "Contabilidad general" },
    { clave: "declaraciones", nombre: "Declaraciones mensuales y anuales" },
    { clave: "personas_fisicas", nombre: "Personas físicas y RESICO" },
    { clave: "personas_morales", nombre: "Personas morales" },
    { clave: "nomina_imss", nombre: "Nómina, IMSS e INFONAVIT" },
    { clave: "facturacion", nombre: "Facturación electrónica (CFDI)" },
    { clave: "defensa_fiscal", nombre: "Requerimientos y defensa ante el SAT" },
    { clave: "auditoria", nombre: "Auditoría" },
    { clave: "constitucion_empresas", nombre: "Constitución de empresas" },
    { clave: "comercio_exterior", nombre: "Comercio exterior" },
    { clave: "finanzas_costos", nombre: "Finanzas y costos" },
    { clave: "plataformas_digitales", nombre: "Plataformas digitales" },
  ],
  // Migración 20270509000000_linea_salud.sql.
  salud: [
    { clave: "medicina_general", nombre: "Medicina general" },
    { clave: "pediatria", nombre: "Pediatría" },
    { clave: "odontologia", nombre: "Odontología" },
    { clave: "psicologia", nombre: "Psicología" },
    { clave: "nutricion", nombre: "Nutrición" },
    { clave: "fisioterapia", nombre: "Fisioterapia" },
  ],
};

export async function especialidadesDe(tipo: TipoDirectorio): Promise<Especialidad[]> {
  const sb = cliente();
  if (!sb) return ESPECIALIDADES_RESPALDO[tipo];
  const { data } = await sb.from("directorio_especialidades").select("clave, nombre").eq("tipo", tipo).order("orden");
  return data?.length ? (data as Especialidad[]) : ESPECIALIDADES_RESPALDO[tipo];
}

// Solo letras, números y espacios: el texto va dentro de un filtro "or" de
// PostgREST, donde comas y paréntesis tienen significado.
export function limpiarBusqueda(q: string | undefined): string {
  return (q ?? "").replace(/[^\p{L}\p{N} ]+/gu, " ").replace(/\s+/g, " ").trim().slice(0, 60);
}

export async function buscarPerfiles(
  tipo: TipoDirectorio,
  filtros: { estado?: string; especialidad?: string; q?: string },
): Promise<PerfilPublico[]> {
  const sb = cliente();
  if (!sb) return [];
  let consulta = sb
    .from("directorio_perfiles")
    .select(COLUMNAS)
    .eq("tipo", tipo)
    .order("destacado", { ascending: false })
    .order("cedula_verificada", { ascending: false })
    .order("publicado_en", { ascending: true })
    .limit(60);
  if (filtros.estado && (ESTADOS_MEXICO as readonly string[]).includes(filtros.estado)) consulta = consulta.eq("estado", filtros.estado);
  if (filtros.especialidad && /^[a-z0-9_]{2,40}$/.test(filtros.especialidad)) consulta = consulta.contains("especialidades", [filtros.especialidad]);
  const q = limpiarBusqueda(filtros.q);
  if (q) consulta = consulta.or(`nombre.ilike.%${q}%,despacho.ilike.%${q}%,ciudad.ilike.%${q}%`);
  const { data, error } = await consulta;
  if (error) return [];
  return (data ?? []) as PerfilPublico[];
}

export async function perfilPorSlug(tipo: TipoDirectorio, slug: string): Promise<PerfilPublico | null> {
  const sb = cliente();
  if (!sb || !/^[a-z0-9-]{1,80}$/.test(slug)) return null;
  const { data } = await sb.from("directorio_perfiles").select(COLUMNAS).eq("tipo", tipo).eq("slug", slug).maybeSingle();
  return (data as PerfilPublico | null) ?? null;
}

// Para el sitemap: todos los perfiles publicados de todos los tipos.
export async function perfilesPublicados(): Promise<{ tipo: TipoDirectorio; slug: string; publicado_en: string | null }[]> {
  const sb = cliente();
  if (!sb) return [];
  try {
    const { data } = await sb.from("directorio_perfiles").select("tipo, slug, publicado_en").limit(5000);
    return (data ?? []) as { tipo: TipoDirectorio; slug: string; publicado_en: string | null }[];
  } catch {
    return [];
  }
}

// Iniciales para el perfil sin foto ("Lic. Ana Ruiz" -> "AR").
export function iniciales(nombre: string): string {
  return nombre
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

export function nombreVisible(p: Pick<PerfilPublico, "titulo" | "nombre">): string {
  return p.titulo ? `${p.titulo} ${p.nombre}` : p.nombre;
}
