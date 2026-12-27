// Tabla de modelos de IA con los créditos de LexyonDigital: copia de
// tablaModelos() de la app (lexyondigital-saas, src/lib/precios-ia.ts).
// Precio = costo del proveedor + 70 %, con IVA incluido; imágenes y video van en créditos del plan. Si cambia allá,
// se regenera aquí.
export type NivelModelo = "economico" | "medio" | "alto";
export type ModeloIa = {
  tipo: "texto" | "imagen" | "video";
  modelo: string;
  proveedor: string;
  uso: string;
  nivel: NivelModelo;
  calidad: number;
  precio: number;
  // Imagen y video: se cobran en créditos del plan, no en saldo.
  creditos?: number;
  creditos10s?: number;
  unidad: string;
};

export const ETIQUETA_NIVEL: Record<NivelModelo, string> = { economico: "Estándar", medio: "Avanzado", alto: "Premium" };
export const ETIQUETA_CALIDAD: Record<number, string> = { 2: "Básica", 3: "Buena", 4: "Muy buena", 5: "Excelente" };

export const MODELOS_IA: ModeloIa[] = [
  {
    "tipo": "texto",
    "modelo": "Qwen3.8 Flash",
    "proveedor": "Alibaba",
    "uso": "El más barato; bien para preguntas frecuentes y agendar",
    "nivel": "economico",
    "calidad": 3,
    "precio": 1.0047,
    "unidad": "por 1,000 respuestas"
  },
  {
    "tipo": "texto",
    "modelo": "GPT-4o mini",
    "proveedor": "OpenAI",
    "uso": "Respuestas rápidas y correctas; buena opción por defecto",
    "nivel": "economico",
    "calidad": 3,
    "precio": 1.071,
    "unidad": "por 1,000 respuestas"
  },
  {
    "tipo": "texto",
    "modelo": "Qwen Plus",
    "proveedor": "Alibaba",
    "uso": "Más cuidadoso con instrucciones largas",
    "nivel": "medio",
    "calidad": 4,
    "precio": 2.652,
    "unidad": "por 1,000 respuestas"
  },
  {
    "tipo": "texto",
    "modelo": "Claude Sonnet 5.5",
    "proveedor": "Anthropic",
    "uso": "El mejor siguiendo instrucciones y redactando; ventas consultivas",
    "nivel": "alto",
    "calidad": 5,
    "precio": 15.3,
    "unidad": "por 1,000 respuestas"
  },
  {
    "tipo": "texto",
    "modelo": "Kimi K3.1 Pro",
    "proveedor": "Moonshot, vía Alibaba",
    "uso": "Razonamiento fuerte, textos largos",
    "nivel": "alto",
    "calidad": 5,
    "precio": 15.3,
    "unidad": "por 1,000 respuestas"
  },
  {
    "tipo": "imagen",
    "modelo": "Nano Banana – Gemini",
    "proveedor": "Replicate",
    "uso": "Sigue el prompt al pie de la letra: textos, íconos de redes, sellos y tu logo real como referencia",
    "nivel": "medio",
    "calidad": 4,
    "precio": 0.0663,
    "creditos": 5,
    "unidad": "por imagen"
  },
  {
    "tipo": "imagen",
    "modelo": "Ideogram v3 Turbo",
    "proveedor": "Replicate",
    "uso": "El mejor para tipografía: anuncios, flyers y diseños con varios textos legibles",
    "nivel": "economico",
    "calidad": 4,
    "precio": 0.051,
    "creditos": 4,
    "unidad": "por imagen"
  },
  {
    "tipo": "imagen",
    "modelo": "Nano Banana 2 – Gemini",
    "proveedor": "Replicate",
    "uso": "Más detalle y mejor ortografía que Nano Banana, también con tu logo real",
    "nivel": "alto",
    "calidad": 5,
    "precio": 0.1139,
    "creditos": 8,
    "unidad": "por imagen"
  },
  {
    "tipo": "imagen",
    "modelo": "Nano Banana Pro – Gemini",
    "proveedor": "Replicate",
    "uso": "El de mejor acabado: anuncios con muchos textos, varias personas y tu logo real",
    "nivel": "alto",
    "calidad": 5,
    "precio": 0.255,
    "creditos": 17,
    "unidad": "por imagen"
  },
  {
    "tipo": "imagen",
    "modelo": "GPT Image 2.6 Flare",
    "proveedor": "OpenAI",
    "uso": "Rápido, entiende instrucciones complicadas y escribe texto legible",
    "nivel": "alto",
    "calidad": 4,
    "precio": 0.102,
    "creditos": 7,
    "unidad": "por imagen"
  },
  {
    "tipo": "imagen",
    "modelo": "GPT Image 2.6 Sunburst",
    "proveedor": "OpenAI",
    "uso": "Máximo detalle de OpenAI: anuncios con muchos elementos y textos",
    "nivel": "alto",
    "calidad": 5,
    "precio": 0.187,
    "creditos": 12,
    "unidad": "por imagen"
  },
  {
    "tipo": "imagen",
    "modelo": "Flux 1.1 Pro",
    "proveedor": "Replicate",
    "uso": "El más realista: fotografía de producto, personas, ambientes",
    "nivel": "medio",
    "calidad": 5,
    "precio": 0.068,
    "creditos": 5,
    "unidad": "por imagen"
  },
  {
    "tipo": "imagen",
    "modelo": "Flux Schnell",
    "proveedor": "Replicate",
    "uso": "Rápido y barato, para probar ideas antes de gastar en la buena",
    "nivel": "economico",
    "calidad": 2,
    "precio": 0.0051,
    "creditos": 1,
    "unidad": "por imagen"
  },
  {
    "tipo": "imagen",
    "modelo": "Imagen 4",
    "proveedor": "Google AI Studio",
    "uso": "Muy buen acabado general y respeta bien el encuadre pedido",
    "nivel": "medio",
    "calidad": 4,
    "precio": 0.068,
    "creditos": 5,
    "unidad": "por imagen"
  },
  {
    "tipo": "imagen",
    "modelo": "Runway Gen-4 Image",
    "proveedor": "Runway",
    "uso": "Mismo motor que el video Gen-4 -- útil para mantener el mismo estilo si ya generas los clips con Runway, sin pagar Replicate aparte",
    "nivel": "alto",
    "calidad": 4,
    "precio": 0.136,
    "creditos": 9,
    "unidad": "por imagen"
  },
  {
    "tipo": "imagen",
    "modelo": "Runway GPT Image 2",
    "proveedor": "Runway",
    "uso": "El modelo de imagen que Runway promueve actualmente en su documentación -- prueba esta opción si Gen-4 Image no da el resultado que buscas",
    "nivel": "alto",
    "calidad": 4,
    "precio": 0.085,
    "creditos": 6,
    "unidad": "por imagen"
  },
  {
    "tipo": "imagen",
    "modelo": "Grok Image",
    "proveedor": "xAI",
    "uso": "Mismo proveedor que el video con voz de Grok Imagine -- evita conectar una cuenta más si ya usas xAI",
    "nivel": "economico",
    "calidad": 3,
    "precio": 0.034,
    "creditos": 3,
    "unidad": "por imagen"
  },
  {
    "tipo": "imagen",
    "modelo": "Qwen-Image 3.0",
    "proveedor": "Alibaba (Qwen / Wan)",
    "uso": "Muy buena relación precio-calidad y escribe bien textos en español dentro de la imagen (promociones, avisos, flyers)",
    "nivel": "medio",
    "calidad": 4,
    "precio": 0.0595,
    "creditos": 4,
    "unidad": "por imagen"
  },
  {
    "tipo": "imagen",
    "modelo": "Wan 2.6 Imagen",
    "proveedor": "Alibaba (Qwen / Wan)",
    "uso": "Rápido, fotos realistas e ilustraciones",
    "nivel": "economico",
    "calidad": 3,
    "precio": 0.051,
    "creditos": 4,
    "unidad": "por imagen"
  },
  {
    "tipo": "video",
    "modelo": "Runway Gen-4.5",
    "proveedor": "Runway",
    "uso": "Movimiento natural y muy apegado a la imagen de inicio. Sin sonido: la voz se agrega aparte.",
    "nivel": "medio",
    "calidad": 4,
    "precio": 1.02,
    "creditos": 65,
    "creditos10s": 130,
    "unidad": "clip de 5 s"
  },
  {
    "tipo": "video",
    "modelo": "Seedance 2.5",
    "proveedor": "Runway",
    "uso": "Movimientos fluidos y escenas con mucha acción; lee prompts muy completos y puede traer la voz.",
    "nivel": "alto",
    "calidad": 4,
    "precio": 2.55,
    "creditos": 163,
    "creditos10s": 325,
    "unidad": "clip de 5 s"
  },
  {
    "tipo": "video",
    "modelo": "Veo 3.1",
    "proveedor": "Runway",
    "uso": "Mucho realismo y voz dentro del video.",
    "nivel": "alto",
    "calidad": 5,
    "precio": 4.08,
    "creditos": 260,
    "creditos10s": 347,
    "unidad": "clip de 5 s"
  },
  {
    "tipo": "video",
    "modelo": "Wan 3",
    "proveedor": "Runway",
    "uso": "Buen equilibrio entre precio y calidad; lee el prompt completo y puede traer la voz.",
    "nivel": "medio",
    "calidad": 3,
    "precio": 0.85,
    "creditos": 55,
    "creditos10s": 109,
    "unidad": "clip de 5 s"
  },
  {
    "tipo": "video",
    "modelo": "Grok Imagine 1.5",
    "proveedor": "Runway",
    "uso": "Una persona que habla a cámara, con voz y labios sincronizados.",
    "nivel": "alto",
    "calidad": 4,
    "precio": 1.377,
    "creditos": 88,
    "creditos10s": 175,
    "unidad": "clip de 5 s"
  },
  {
    "tipo": "video",
    "modelo": "Runway Act-Two",
    "proveedor": "Runway",
    "uso": "Tu personaje calca una actuación real: sube en cada escena un video de alguien diciendo el diálogo. No lee el prompt.",
    "nivel": "economico",
    "calidad": 4,
    "precio": 0.425,
    "creditos": 28,
    "creditos10s": 55,
    "unidad": "clip de 5 s"
  },
  {
    "tipo": "video",
    "modelo": "Grok Imagine 1.5",
    "proveedor": "xAI",
    "uso": "Una persona que habla a cámara, con voz, labios y sonido ambiente en un solo paso.",
    "nivel": "alto",
    "calidad": 5,
    "precio": 1.207,
    "creditos": 77,
    "creditos10s": 153,
    "unidad": "clip de 5 s"
  },
  {
    "tipo": "video",
    "modelo": "Grok Imagine 1.5 Lite",
    "proveedor": "xAI",
    "uso": "También habla a cámara y es el más barato: bueno para pruebas y videos sencillos.",
    "nivel": "economico",
    "calidad": 3,
    "precio": 0.272,
    "creditos": 18,
    "creditos10s": 34,
    "unidad": "clip de 5 s"
  },
  {
    "tipo": "video",
    "modelo": "Grok Imagine",
    "proveedor": "xAI",
    "uso": "La versión anterior de Grok Imagine, con voz dentro del video.",
    "nivel": "medio",
    "calidad": 4,
    "precio": 0.612,
    "creditos": 39,
    "creditos10s": 77,
    "unidad": "clip de 5 s"
  },
  {
    "tipo": "video",
    "modelo": "Wan 3",
    "proveedor": "Replicate",
    "uso": "Movimiento cinematográfico a partir de la imagen de inicio. La voz se agrega aparte.",
    "nivel": "medio",
    "calidad": 3,
    "precio": 0.85,
    "creditos": 55,
    "creditos10s": 109,
    "unidad": "clip de 5 s"
  },
  {
    "tipo": "video",
    "modelo": "Wan 2.7",
    "proveedor": "Alibaba (Qwen / Wan)",
    "uso": "Movimiento natural a partir de la imagen de inicio. La voz se agrega aparte.",
    "nivel": "medio",
    "calidad": 3,
    "precio": 0.85,
    "creditos": 55,
    "creditos10s": 109,
    "unidad": "clip de 5 s"
  },
  {
    "tipo": "video",
    "modelo": "Wan 2.6 Flash",
    "proveedor": "Alibaba (Qwen / Wan)",
    "uso": "Rápido y económico, sin sonido: escenas de apoyo o pruebas. La voz se agrega aparte.",
    "nivel": "economico",
    "calidad": 3,
    "precio": 0.212,
    "creditos": 14,
    "creditos10s": 28,
    "unidad": "clip de 5 s"
  }
];

export function formatoPrecioModelo(n: number): string {
  return n < 0.1 ? n.toFixed(3) : n.toFixed(2);
}
