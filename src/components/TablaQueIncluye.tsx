// Tabla «Qué incluye cada plan» de las páginas de precios de abogados,
// contadores y salud (la de /precios de negocios usa el mismo formato).
import type { GrupoComparativa } from "@/lib/planes-directorio";

const TARJETA = "rounded-2xl border border-[var(--color-borde)] bg-[var(--color-tarjeta)]";

function Celda({ valor }: { valor: string | boolean }) {
  if (valor === true) return <span className="font-semibold text-[var(--color-datos)]" aria-label="Incluido">✓</span>;
  if (valor === false) return <span className="text-[var(--color-texto-mute)]" aria-label="No incluido">—</span>;
  return <>{valor}</>;
}

export function TablaQueIncluye({ columnas, grupos }: { columnas: string[]; grupos: GrupoComparativa[] }) {
  return (
    <div className={`${TARJETA} mt-6 overflow-x-auto`}>
      <table className="w-full min-w-[720px] text-sm">
        <thead>
          <tr className="border-b border-[var(--color-borde)] text-left text-xs uppercase tracking-wide text-[var(--color-texto-mute)]">
            <th className="px-5 py-3 font-semibold">Función</th>
            {columnas.map((c) => (
              <th key={c} className="px-5 py-3 text-center font-semibold">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-[var(--color-texto)]">
          {grupos.map((g) => [
            <tr key={g.titulo} className="bg-[var(--color-bg)]">
              <td colSpan={columnas.length + 1} className="px-5 py-2 text-xs font-semibold uppercase tracking-wide text-[var(--color-texto-mute)]">
                {g.titulo}
              </td>
            </tr>,
            ...g.filas.map((f) => (
              <tr key={`${g.titulo}-${f.concepto}`} className="border-t border-[var(--color-borde)]">
                <td className="px-5 py-2.5">{f.concepto}</td>
                {f.valores.map((v, i) => (
                  <td key={i} className="px-5 py-2.5 text-center">
                    <Celda valor={v} />
                  </td>
                ))}
              </tr>
            )),
          ])}
        </tbody>
      </table>
    </div>
  );
}
