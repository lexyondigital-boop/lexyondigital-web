import Image from "next/image";

// Mismo isotipo + wordmark que app.lexyondigital.com.mx (logo oficial del
// león en /public/logo.png + wordmark). "LexyonDigital" va completo en
// degradado: --gradiente-wordmark cambia por tema y arranca con el
// color de la submarca (naranja Legal, turquesa Contable, tornasol Negocios).
// Con `submarca` ("Legal", "Contabilidad") se agrega su nombre en el color
// de acento del tema de esa sub-marca.
const DEGRADADO = {
  backgroundImage: "var(--gradiente-wordmark, var(--gradiente-marca))",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
} as const;

export function Logo({ tamaño = "md", submarca }: { tamaño?: "sm" | "md" | "lg"; submarca?: string }) {
  const alturaTexto = tamaño === "sm" ? "text-lg" : tamaño === "lg" ? "text-3xl" : "text-2xl";
  const tamañoIcono = tamaño === "sm" ? 28 : tamaño === "lg" ? 44 : 36;

  return (
    <div className="flex items-center gap-2.5">
      <Image
        src="/logo.png"
        alt={submarca ? `Logotipo de LexyonDigital ${submarca}` : "Logotipo de LexyonDigital"}
        width={tamañoIcono}
        height={tamañoIcono}
        className="shrink-0 rounded-[22%] object-cover"
      />
      {submarca ? (
        <span className={`${alturaTexto} flex flex-col font-bold leading-none sm:flex-row sm:items-baseline sm:gap-1.5`}>
          <span style={DEGRADADO}>LexyonDigital</span>
          <span className="text-[0.72em] sm:text-[1em]" style={{ color: "var(--color-marca)" }}>
            {submarca}
          </span>
        </span>
      ) : (
        <span className={`${alturaTexto} font-bold`} style={DEGRADADO}>
          LexyonDigital
        </span>
      )}
    </div>
  );
}
