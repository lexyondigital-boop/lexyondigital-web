import { SERVICIOS } from "@/lib/servicios";
import { CONFIG_DIRECTORIO, type TipoDirectorio } from "@/lib/directorio";

// Elige a dónde lleva el recuadro con que termina cada artículo del blog,
// según su tema (enlace interno = autoridad para esa página). El primer grupo
// que coincida gana; si ninguno coincide, va al agente de IA.
//
// LexyonDigital no presta servicios legales, contables ni médicos: los temas
// fiscales, legales y de consultorio llevan al directorio de su línea, donde
// el lector encuentra a un profesional (o, si es profesional, se registra).
export type DestinoArticulo = { nombre: string; resumen: string; href: string; boton: string; pregunta: string };

const REGLAS: { destino: string; patron: RegExp }[] = [
  { destino: "contable", patron: /\b(sat|resico|iva|isr|contab\w*|fiscal\w*|factur\w*|cfdi|declaraci\w*)\b/i },
  { destino: "salud", patron: /\b(consultorios?|cofepris|pacientes?|m[eé]dic[oa]s?|cl[ií]nicas?|nom-004)\b/i },
  { destino: "legal", patron: /\b(impi|marca|contrato\w*|legal\w*|aviso de privacidad|t[eé]rminos y condiciones)\b/i },
  { destino: "paginas-web-seo", patron: /\b(seo|google analytics|ga4|search console|p[aá]gina web|landing)\b/i },
  { destino: "capacitacion-marketing-digital", patron: /\b(meta ads|facebook ads|instagram ads|anuncio\w*|campa[nñ]a\w*)\b/i },
  { destino: "automatizacion-agentes-ia", patron: /\b(whatsapp|agente|chatbot|inteligencia artificial|ia|citas?)\b/i },
];

const DIRECTORIOS: TipoDirectorio[] = ["legal", "contable", "salud"];

function destinoDe(clave: string): DestinoArticulo | null {
  if ((DIRECTORIOS as string[]).includes(clave)) {
    const c = CONFIG_DIRECTORIO[clave as TipoDirectorio];
    return {
      nombre: c.tituloListado.replace(/ en México$/, ""),
      resumen: c.descripcion,
      href: c.ruta,
      boton: "Ir al directorio",
      pregunta: "¿Buscas a un profesional?",
    };
  }
  const s = SERVICIOS.find((x) => x.slug === clave);
  if (!s) return null;
  return { nombre: s.nombre, resumen: s.resumen, href: `/servicios/${s.slug}`, boton: "Conocer el servicio", pregunta: "¿Te ayudamos con esto?" };
}

export function servicioRelacionado(titulo: string, contenido: string): DestinoArticulo {
  const texto = `${titulo}\n${titulo}\n${contenido.slice(0, 1500)}`;
  for (const r of REGLAS) {
    if (r.patron.test(texto)) {
      const d = destinoDe(r.destino);
      if (d) return d;
    }
  }
  return destinoDe("automatizacion-agentes-ia") ?? destinoDe(SERVICIOS[0].slug)!;
}
