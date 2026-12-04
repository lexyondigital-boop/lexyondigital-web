import Image from "next/image";

// Mismo isotipo + wordmark que app.lexyondigital.com.mx (logo oficial del
// león en /public/logo.png + wordmark). "LexyonDigital" va completo en
// degradado: --gradiente-wordmark cambia por tema y arranca con el
// color de la submarca (naranja Legal, turquesa Contable, tornasol Negocios).
export function Logo({ tamaño = "md" }: { tamaño?: "sm" | "md" | "lg" }) {
  const alturaTexto = tamaño === "sm" ? "text-lg" : tamaño === "lg" ? "text-3xl" : "text-2xl";
  const tamañoIcono = tamaño === "sm" ? 28 : tamaño === "lg" ? 44 : 36;

  return (
    <div className="flex items-center gap-2.5">
      <Image
        src="/logo.png"
        alt="Logotipo de LexyonDigital"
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
        LexyonDigital
      </span>
    </div>
  );
}
