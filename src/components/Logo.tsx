import Image from "next/image";

// Mismo isotipo + wordmark que app.lexyondigital.com.mx (logo oficial del
// león en /public/logo.png + wordmark). El nombre va completo en degradado:
// --gradiente-wordmark cambia por tema y arranca con el color de la
// submarca (naranja Legal en Negro, turquesa Contable en Blanco tornasol,
// tornasol Negocios). Con `submarca` ("LexyonLegal", "LexyonContable") el
// wordmark es ese nombre, con el mismo diseño.
export function Logo({ tamaño = "md", submarca }: { tamaño?: "sm" | "md" | "lg"; submarca?: string }) {
  const alturaTexto = tamaño === "sm" ? "text-lg" : tamaño === "lg" ? "text-3xl" : "text-2xl";
  const tamañoIcono = tamaño === "sm" ? 28 : tamaño === "lg" ? 44 : 36;
  const nombre = submarca ?? "LexyonDigital";

  return (
    <div className="flex items-center gap-2.5">
      <Image
        src="/logo.png"
        alt={`Logotipo de ${nombre}`}
        width={tamañoIcono}
        height={tamañoIcono}
        className="shrink-0 rounded-[22%] object-cover"
      />
      <span
        className={`${alturaTexto} font-bold`}
        style={{
          backgroundImage: "var(--gradiente-wordmark, var(--gradiente-marca))",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
        }}
      >
        {nombre}
      </span>
    </div>
  );
}
