import Link from "next/link";
import { LegalLayout } from "@/components/LegalLayout";
import { ACTUALIZADO_AVISOS } from "@/components/legal/AvisoPartes";
import { CONFIG_DIRECTORIO, type TipoDirectorio } from "@/lib/directorio";

// /privacidad/clientes y /privacidad/profesionales: cada sub-marca tiene su
// propio aviso; aquí solo se elige cuál (enlaces del pie general y enlaces
// que ya se hayan compartido).
export function ElegirAviso({ para }: { para: "clientes" | "profesionales" }) {
  const tipos: TipoDirectorio[] = ["legal", "contable"];
  return (
    <LegalLayout titulo={`Aviso de privacidad ${para}`} actualizado={ACTUALIZADO_AVISOS}>
      <p>
        {para === "clientes"
          ? "Cada directorio tiene su propio aviso de privacidad para quienes buscan un profesional. Elige el que te corresponde:"
          : "Cada directorio tiene su propio aviso de privacidad para los profesionales registrados. Elige el que te corresponde:"}
      </p>
      <ul>
        {tipos.map((t) => {
          const c = CONFIG_DIRECTORIO[t];
          return (
            <li key={t}>
              <Link href={`${c.ruta}/privacidad/${para}`}>
                {c.marca}: {para === "clientes" ? `si buscas ${c.singular}` : `si eres ${c.singular}`}
              </Link>
            </li>
          );
        })}
      </ul>
      <p>
        Para los demás servicios de LexyonDigital, consulta el <Link href="/privacidad">Aviso de Privacidad</Link> general.
      </p>
    </LegalLayout>
  );
}
