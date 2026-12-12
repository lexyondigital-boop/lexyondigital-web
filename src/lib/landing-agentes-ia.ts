// Lo que cambia seguido en la landing del agente de IA.

// ID del video de YouTube (lo que va después de watch?v=). Vacío = se
// usa VIDEO_PROPIO.
export const VIDEO_YOUTUBE: string = "";

// Video servido desde public/. Provisional (presentador generado con IA) hasta
// tener el grabado en YouTube.
export const VIDEO_PROPIO: string = "/videos/agentes-ia-landing-7d.mp4";

// Fecha límite de la configuración gratis (Profeco: toda promoción con su
// vigencia a la vista). Al vencer, quitar la promoción de la landing.
export const VIGENCIA_OFERTA: string = "31 de enero de 2027";

export const AVISO_OFERTA = VIGENCIA_OFERTA ? `Oferta válida hasta el ${VIGENCIA_OFERTA}` : "Oferta por tiempo limitado";
