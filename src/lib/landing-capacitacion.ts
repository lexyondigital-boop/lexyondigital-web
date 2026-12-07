// Lo que cambia seguido en la landing de Capacitación en Marketing Digital.

// ID del video de YouTube (lo que va después de watch?v=). Vacío = se usa VIDEO_PROPIO.
export const VIDEO_YOUTUBE: string = "";

// Provisional (presentador generado con IA) hasta tener el grabado en YouTube.
export const VIDEO_PROPIO: string = "/videos/capacitacion-landing.mp4";

// Precios en pesos, IVA incluido.
export const PRECIO_SESION = 299;
export const PRECIO_PAQUETE = 499;
export const AHORRO_PAQUETE = PRECIO_SESION * 3 - PRECIO_PAQUETE;

export type Opcion = "una" | "tres";
export const OPCIONES: Record<Opcion, { nombre: string; precio: number; servicio: string }> = {
  una: { nombre: "Una sesión", precio: PRECIO_SESION, servicio: `Capacitación en Marketing, una sesión ($${PRECIO_SESION}).` },
  tres: { nombre: "Tres sesiones", precio: PRECIO_PAQUETE, servicio: `Capacitación en Marketing, primera de tres sesiones ($${PRECIO_PAQUETE} las tres).` },
};
