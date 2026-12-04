import type { Metadata } from "next";
import Link from "next/link";
import { BannerPrueba } from "@/components/BannerPrueba";
import { AVISO_OFERTA } from "@/lib/landing-agentes-ia";
import { metadataPagina } from "@/lib/metadata-pagina";
import { URL_WHATSAPP } from "@/lib/sitio";
import { COMPARATIVA, CONSUMO_USD, EXTRAS, PAQUETES, RECARGAS_USD, descuento, pesos } from "@/lib/planes";
import { ETIQUETA_CALIDAD, ETIQUETA_NIVEL, MODELOS_IA, formatoPrecioModelo } from "@/lib/modelos-ia";

export const metadata: Metadata = metadataPagina({
  titulo: "Precios — LexyonDigital",
  descripcion:
    "Planes Esencial, Profesional y Empresarial desde $499 + IVA al mes: agente de IA para WhatsApp, CRM, agenda de citas, campañas y reportes. Prueba gratis 14 días.",
  ruta: "/precios",
});

const TARJETA = "rounded-2xl border border-[var(--color-borde)] bg-[var(--color-tarjeta)]";

function Celda({ valor }: { valor: string | boolean }) {
  if (valor === true) return <span className="font-semibold text-[var(--color-datos)]" aria-label="Incluido">✓</span>;
  if (valor === false) return <span className="text-[var(--color-texto-mute)]" aria-label="No incluido">—</span>;
  return <>{valor}</>;
}

export default function PreciosPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <header className="mx-auto max-w-2xl text-center">
        <span className="mb-3 inline-block rounded-full border border-[var(--color-borde)] px-3 py-1 text-xs font-medium uppercase tracking-wide text-[var(--color-texto-mute)]">
          Precios en pesos mexicanos + IVA
        </span>
        <h1 className="text-balance text-3xl font-bold leading-tight text-[var(--color-texto)] sm:text-4xl">
          Un agente de IA para tu WhatsApp desde el primer plan
        </h1>
        <p className="mt-4 text-[var(--color-texto-mute)]">
          Precio por cuenta, no por usuario. Sin plazo forzoso. Prueba gratis de 14 días con todo lo del plan
          Profesional, sin tarjeta de crédito.
        </p>
        <div className="mt-6">
          <BannerPrueba compacto />
        </div>
      </header>

      <section aria-label="Planes" className="mt-12 grid gap-5 lg:grid-cols-3">
        {PAQUETES.map((p) => (
          <article
            key={p.clave}
            className={`${TARJETA} relative flex flex-col p-6 ${p.destacado ? "border-2 border-[var(--color-marca)]" : ""}`}
          >
            {p.destacado && (
              <span className="absolute -top-3 left-6 rounded-full bg-[var(--color-marca)] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--color-marca-fg)]">
                Más popular
              </span>
            )}
            <h2 className="text-lg font-semibold text-[var(--color-texto)]">{p.nombre}</h2>
            <p className="mt-1 text-sm text-[var(--color-texto-mute)]">{p.para}</p>
            <p className="mt-5 flex flex-wrap items-center gap-2 text-sm">
              <s className="text-[var(--color-texto-mute)]" aria-label={`Precio de lista ${pesos(p.listaMensual)}`}>
                {pesos(p.listaMensual)}
              </s>
              <span className="rounded-full px-2 py-0.5 text-xs font-semibold" style={{ background: "var(--color-datos)", color: "#06302b" }}>
                {descuento(p.mensual, p.listaMensual)}% de descuento
              </span>
            </p>
            <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
              <span className="text-4xl font-bold tracking-tight text-[var(--color-texto)]">{pesos(p.mensual)}</span>
              <span className="text-sm text-[var(--color-texto-mute)]">MXN al mes + IVA</span>
            </p>
            <p className="mt-1 text-sm text-[var(--color-texto-mute)]">
              Anual: <s>{pesos(p.listaAnual)}</s> {pesos(p.anual)} + IVA (2 meses gratis)
            </p>
            <ul className="mt-6 flex-1 space-y-2.5 text-sm text-[var(--color-texto)]">
              {p.resumen.map((r) => (
                <li key={r} className="flex gap-2.5">
                  <span className="text-[var(--color-datos)]" aria-hidden="true">
                    ✓
                  </span>
                  {r}
                </li>
              ))}
            </ul>
            <Link
              href={`/registro?plan=${p.clave}`}
              className="mt-6 rounded-xl px-4 py-2.5 text-center text-sm font-semibold transition-opacity hover:opacity-90"
              style={
                p.destacado
                  ? { background: "var(--color-accion)", color: "var(--color-accion-fg)" }
                  : { border: "1px solid var(--color-borde-alto)", color: "var(--color-texto)" }
              }
            >
              Probar gratis 14 días
            </Link>
          </article>
        ))}
      </section>

      <aside className={`${TARJETA} mt-8 border-l-4 p-5`} style={{ borderLeftColor: "var(--color-aviso)" }}>
        <h2 className="font-semibold text-[var(--color-texto)]">Los mensajes de WhatsApp los cobra Meta por separado</h2>
        <p className="mt-2 text-sm text-[var(--color-texto-mute)]">
          Ningún plan incluye el costo de los mensajes de plantilla de WhatsApp, que son los que tú envías primero:
          campañas, recordatorios y avisos. Meta los cobra directamente a la tarjeta que registras en tu cuenta de
          WhatsApp Business, con su tarifa vigente para México (como referencia, alrededor de USD 0.04 por mensaje de
          marketing y USD 0.01 por mensaje de utilidad). Contestarle a un cliente dentro de las 24 horas desde su último
          mensaje no tiene costo de Meta. LexyonDigital no cobra ni factura estos cargos.
        </p>
      </aside>

      <section aria-labelledby="t-comparativa" className="mt-16">
        <h2 id="t-comparativa" className="text-2xl font-bold text-[var(--color-texto)]">
          Qué incluye cada plan
        </h2>
        <div className={`${TARJETA} mt-6 overflow-x-auto`}>
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b border-[var(--color-borde)] text-left text-xs uppercase tracking-wide text-[var(--color-texto-mute)]">
                <th className="px-5 py-3 font-semibold">Función</th>
                {PAQUETES.map((p) => (
                  <th key={p.clave} className="px-5 py-3 text-center font-semibold">
                    {p.nombre}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-[var(--color-texto)]">
              {COMPARATIVA.map((g) => [
                <tr key={g.titulo} className="bg-[var(--color-bg)]">
                  <td colSpan={4} className="px-5 py-2 text-xs font-semibold uppercase tracking-wide text-[var(--color-texto-mute)]">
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
      </section>

      <section aria-labelledby="t-extras" className="mt-16 grid gap-6 lg:grid-cols-2">
        <div>
          <h2 id="t-extras" className="text-2xl font-bold text-[var(--color-texto)]">
            Extras
          </h2>
          <p className="mt-2 text-sm text-[var(--color-texto-mute)]">Se suman a cualquier plan. Precios en MXN + IVA.</p>
          <ul className={`${TARJETA} mt-4 divide-y divide-[var(--color-borde)] text-sm`}>
            {EXTRAS.map((e) => (
              <li key={e.concepto} className="flex justify-between gap-4 px-5 py-3">
                <span className="text-[var(--color-texto)]">{e.concepto}</span>
                <span className="shrink-0 font-semibold tabular-nums text-[var(--color-texto)]">{e.precio}</span>
              </li>
            ))}
            <li className="flex justify-between gap-4 px-5 py-3">
              <span className="text-[var(--color-texto)]">
                Implementación (pago único): conexión con Meta, agente de IA, plantillas y flujos
              </span>
              <span className="shrink-0 text-right font-semibold tabular-nums text-[var(--color-texto)]">
                <s className="block font-normal text-[var(--color-texto-mute)]">{PAQUETES.map((p) => pesos(p.implementacion)).join(" · ")}</s>
                Gratis al contratar
              </span>
            </li>
          </ul>
          <p className="mt-2 text-xs text-[var(--color-texto-mute)]">
            La implementación es opcional y su precio varía por plan (Esencial · Profesional · Empresarial). {AVISO_OFERTA}:
            es gratis en los tres planes al contratar tu primer mes. También puedes configurar
            tu cuenta tú mismo con nuestras guías.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-[var(--color-texto)]">Saldo prepago en dólares</h2>
          <p className="mt-2 text-sm text-[var(--color-texto-mute)]">
            Las llamadas con IA, las imágenes, los videos, las estrategias de contenido, las tendencias y las respuestas
            del agente fuera de la bolsa de tu plan se pagan con saldo prepago: recargas tu cuenta y cada uso se
            descuenta. Sin saldo, estas funciones se pausan hasta tu siguiente recarga. Las imágenes, los videos y las
            respuestas extra del agente cuestan según el modelo que elijas (tabla de abajo). Precios en dólares (USD) + IVA.
          </p>
          <ul className={`${TARJETA} mt-4 divide-y divide-[var(--color-borde)] text-sm`}>
            {CONSUMO_USD.map((c) => (
              <li key={c.concepto} className="flex justify-between gap-4 px-5 py-3">
                <span className="text-[var(--color-texto)]">{c.concepto}</span>
                {c.precio.startsWith("$") ? (
                  <span className="shrink-0 font-semibold tabular-nums text-[var(--color-texto)]">{c.precio} USD</span>
                ) : (
                  <a href="#t-modelos" className="shrink-0 font-semibold text-[var(--color-marca)] underline">
                    {c.precio} ↓
                  </a>
                )}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm font-medium text-[var(--color-texto)]">Recargas</p>
          <ul className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {RECARGAS_USD.map((monto) => (
              <li key={monto} className={`${TARJETA} p-4 text-center`}>
                <span className="block text-xl font-bold text-[var(--color-texto)]">${monto}</span>
                <span className="mt-1 block text-xs text-[var(--color-texto-mute)]">USD + IVA</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="t-modelos" className="mt-16">
        <h2 id="t-modelos" className="text-2xl font-bold text-[var(--color-texto)]">
          Modelos de IA: precio y calidad
        </h2>
        <p className="mt-2 max-w-3xl text-sm text-[var(--color-texto-mute)]">
          Dentro de la plataforma eliges cómo usar la IA. <strong>Con créditos de LexyonDigital</strong> usamos nuestras
          llaves y cada uso se descuenta de tu saldo con estos precios (costo del proveedor + 70 %, IVA incluido).{" "}
          <strong>Con tus propias APIs</strong> conectas tus llaves de cada proveedor y le pagas directo; lo que no
          conectes se cobra de tu saldo. Cada plan incluye una bolsa mensual de respuestas del agente: un modelo
          económico gasta 1 respuesta de la bolsa, uno medio 2 y uno alto 5.
        </p>
        {(["texto", "imagen", "video"] as const).map((tipo) => (
          <div key={tipo} className="mt-6">
            <h3 className="font-semibold text-[var(--color-texto)]">
              {tipo === "texto" ? "✍️ Texto: agente de WhatsApp y contenido" : tipo === "imagen" ? "🖼️ Imágenes" : "🎬 Video"}
            </h3>
            <div className={`${TARJETA} mt-3 overflow-x-auto`}>
              <table className="w-full min-w-[640px] text-sm">
                <thead className="text-left text-xs uppercase tracking-wide text-[var(--color-texto-mute)]">
                  <tr>
                    <th className="px-4 py-3">Modelo</th>
                    <th className="px-4 py-3">Para qué sirve</th>
                    <th className="px-4 py-3">Precio</th>
                    <th className="px-4 py-3">Calidad</th>
                    <th className="px-4 py-3 text-right">USD con IVA</th>
                  </tr>
                </thead>
                <tbody>
                  {MODELOS_IA.filter((m) => m.tipo === tipo).map((m) => (
                    <tr key={`${m.tipo}-${m.modelo}-${m.proveedor}`} className="border-t border-[var(--color-borde)] align-top">
                      <td className="px-4 py-3">
                        <span className="block font-medium text-[var(--color-texto)]">{m.modelo}</span>
                        <span className="text-xs text-[var(--color-texto-mute)]">{m.proveedor}</span>
                      </td>
                      <td className="px-4 py-3 text-[var(--color-texto-mute)]">{m.uso}</td>
                      <td className="px-4 py-3 text-[var(--color-texto)]">{ETIQUETA_NIVEL[m.nivel]}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-[var(--color-texto)]">
                        {"★".repeat(m.calidad)}
                        {"☆".repeat(5 - m.calidad)}
                        <span className="block text-xs text-[var(--color-texto-mute)]">{ETIQUETA_CALIDAD[m.calidad]}</span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-[var(--color-texto)]">
                        <span className="font-semibold">${formatoPrecioModelo(m.precio)}</span>
                        <span className="block text-xs text-[var(--color-texto-mute)]">{m.unidad}</span>
                        {m.precio10s !== null && (
                          <span className="block text-xs text-[var(--color-texto-mute)]">${formatoPrecioModelo(m.precio10s)} el de 10 s</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
        <p className="mt-3 text-xs text-[var(--color-texto-mute)]">
          Respuesta típica del agente: unos 3,000 tokens de entrada (instrucciones e historial) y 300 de salida; el cobro
          real es por los tokens usados. Los precios de los proveedores cambian; aplica el vigente al momento del uso.
        </p>
      </section>

      <section aria-labelledby="t-preguntas" className="mt-16 max-w-3xl">
        <h2 id="t-preguntas" className="text-2xl font-bold text-[var(--color-texto)]">
          Preguntas frecuentes
        </h2>
        <dl className="mt-6 space-y-6 text-sm">
          <div>
            <dt className="font-semibold text-[var(--color-texto)]">¿Los precios incluyen IVA?</dt>
            <dd className="mt-1 text-[var(--color-texto-mute)]">
              No. Los planes y extras están en pesos mexicanos y el saldo prepago en dólares; a todo se le suma el
              16% de IVA al cobrar. El precio tachado es el precio de lista de cada plan.
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-[var(--color-texto)]">¿Qué pasa si llego al límite de mi plan?</dt>
            <dd className="mt-1 text-[var(--color-texto-mute)]">
              Lo que ya tienes sigue funcionando; solo no podrás crear más (usuarios, contactos, profesionales…)
              hasta que agregues un extra o cambies de plan. Los contactos que te escriben por WhatsApp siempre se
              registran, aunque hayas llegado al límite.
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-[var(--color-texto)]">¿Puedo cambiar de plan o cancelar?</dt>
            <dd className="mt-1 text-[var(--color-texto-mute)]">
              Sí, cuando quieras y sin penalización. Bajar de plan no borra tu información. Si cancelas, tus datos se
              eliminan a los 30 días, como explican los <Link href="/terminos" className="underline">Términos y Condiciones</Link>.
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-[var(--color-texto)]">¿Por qué Meta cobra aparte los mensajes?</dt>
            <dd className="mt-1 text-[var(--color-texto-mute)]">
              Meta (la empresa dueña de WhatsApp) cobra cada mensaje de plantilla según su tarifa. Pagarlo directo
              con tu tarjeta te da la tarifa oficial sin recargos de intermediarios, y la puedes revisar en tu cuenta
              de WhatsApp Business.
            </dd>
          </div>
        </dl>
      </section>

      <section className={`${TARJETA} mt-16 p-8 text-center`}>
        <h2 className="text-2xl font-bold text-[var(--color-texto)]">¿No sabes cuál elegir?</h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-[var(--color-texto-mute)]">
          Empieza con la prueba gratis o escríbenos por WhatsApp y te ayudamos a elegir el plan para tu negocio.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/registro"
            className="rounded-xl px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90"
            style={{ background: "var(--color-accion)", color: "var(--color-accion-fg)" }}
          >
            Probar gratis 14 días
          </Link>
          <a
            href={URL_WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-[var(--color-borde-alto)] px-5 py-2.5 text-sm font-semibold text-[var(--color-texto)] transition-opacity hover:opacity-90"
          >
            Escríbenos por WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
