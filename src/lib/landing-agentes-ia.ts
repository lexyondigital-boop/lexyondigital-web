// Lo que cambia seguido en la landing del agente de IA.

// ID del video de YouTube (lo que va después de watch?v=). Vacío = se usa el
// video provisional de public/landing/agentes-ia.
export const VIDEO_YOUTUBE: string = "";

// Fecha límite de la configuración gratis, p. ej. "31 de diciembre de 2026".
export const VIGENCIA_OFERTA: string = "";

export const AVISO_OFERTA = VIGENCIA_OFERTA ? `Oferta válida hasta el ${VIGENCIA_OFERTA}` : "Oferta por tiempo limitado";
