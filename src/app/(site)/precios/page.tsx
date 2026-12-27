import type { Metadata } from "next";
import Link from "next/link";
import { BannerPrueba } from "@/components/BannerPrueba";
import { metadataPagina } from "@/lib/metadata-pagina";
import { URL_WHATSAPP } from "@/lib/sitio";
import { COMPARATIVA, CONSUMO_USD, DESCUENTO_ANUAL, DIAS_PRUEBA, EXTRAS, PAQUETES, RECARGAS_USD, pesos } from "@/lib/planes";
import { ETIQUETA_CALIDAD, ETIQUETA_NIVEL, MODELOS_IA, formatoPrecioModelo } from "@/lib/modelos-ia";

export const metadata: Metadata = metadataPagina({
  titulo: "Precios — LexyonDigital",
  descripcion:
    "Planes Esencial, Profesional y Empresarial desde $289 al mes con IVA incluido: agente de IA para WhatsApp, CRM, agenda de citas, campañas y reportes. Prueba gratis 7 días.",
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
          Precios en pesos mexicanos, IVA incluido
        </span>
        <h1 className="text-balance text-3xl font-bold leading-tight text-[var(--color-texto)] sm:text-4xl">
          Un agente de IA para tu WhatsApp desde el primer plan
        </h1>
        <p className="mt-4 text-[var(--color-texto-mute)]">
          Precio por cuenta, no por usuario. Sin plazo forzoso. Prueba gratis de {DIAS_PRUEBA} días del plan
          Esencial, sin tarjeta de crédito; al terminar contratas el plan que elijas.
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
            <p className="mt-5 flex flex-wrap items-baseline gap-x-2">
              <span className="text-4xl font-bold tracking-tight text-[var(--color-texto)]">{pesos(p.mensual)}</span>
              <span className="text-sm text-[var(--color-texto-mute)]">MXN al mes, IVA incluido</span>
            </p>
            <p className="mt-1 text-sm text-[var(--color-texto-mute)]">
              Anual: {pesos(p.anual)} ({DESCUENTO_ANUAL} % de descuento)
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
              {p.clave === "esencial" ? `Probar gratis ${DIAS_PRUEBA} días` : `Empezar con ${p.nombre}`}
            </Link>
            {p.clave !== "esencial" && (
              <p className="mt-2 text-center text-xs text-[var(--color-texto-mute)]">
                Empiezas con {DIAS_PRUEBA} días gratis de Esencial y lo contratas desde la plataforma.
              </p>
            )}
          </article>
        ))}
      </section>

      <aside className={`${TARJETA} mt-8 border-l-4 p-5`} style={{ borderLeftColor: "var(--color-aviso)" }}>
        <h2 className="font-semibold text-[var(--color-texto)]">Los mensajes de WhatsApp los cobra Meta por separado</h2>
        <p className="mt-2 text-sm text-[var(--color-texto-mute)]">
          Ningún plan incluye el costo de los mensajes de WhatsApp. Meta los cobra directamente a la tarjeta que
          registras en tu cuenta de WhatsApp Business, con su tarifa vigente para México. Como referencia a diciembre
          de 2026, antes de impuestos: las respuestas a quien te escribe (incluidas las del agente de IA) son gratis
          hasta 1,000 al mes por número y después cuestan $0.16 cada una; los recordatorios y avisos, $0.16; las
          campañas y promociones, $0.73. LexyonDigital no cobra ni factura estos cargos.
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
          <p className="mt-2 text-sm text-[var(--color-texto-mute)]">Se suman a cualquier plan. Precios en MXN, IVA incluido.</p>
          <ul className={`${TARJETA} mt-4 divide-y divide-[var(--color-borde)] text-sm`}>
            {EXTRAS.map((e) => (
              <li key={e.concepto} className="flex justify-between gap-4 px-5 py-3">
                <span className="text-[var(--color-texto)]">{e.concepto}</span>
                <span className="shrink-0 font-semibold tabular-nums text-[var(--color-texto)]">{e.precio}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-[var(--color-texto-mute)]">
            Con los créditos de LexyonDigital el agente usa la IA Estándar; Empresarial y el complemento Modelo avanzado
            activan Qwen Plus o Terra (cada respuesta cuenta por 4 en tu bolsa). Con tu propia API puedes usar cualquier modelo.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-[var(--color-texto)]">Saldo prepago en dólares</h2>
          <p className="mt-2 text-sm text-[var(--color-texto-mute)]">
            Las llamadas con IA, las estrategias de contenido y las respuestas
            del agente fuera de la bolsa de tu plan se pagan con saldo prepago: recargas tu cuenta y cada uso se
            descuenta. Sin saldo, estas funciones se pausan hasta tu siguiente recarga. Las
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
          llaves: las imágenes y los videos gastan los créditos de tu plan y lo demás se descuenta de tu saldo con estos precios (costo del
          proveedor + 70 %, IVA incluido).{" "}
          <strong>Con tus propias APIs</strong> conectas tus llaves de cada proveedor y le pagas directo; lo que no
          conectes se cobra de tu saldo. Cada plan incluye una bolsa mensual de créditos de IA: cada respuesta del agente
          gasta 1 crédito con un modelo Estándar, 4 con uno Avanzado y 10 con uno Premium. Analizar un documento
          gasta 5 créditos (Avanzado) o 10 (Premium) por cada 30 páginas, más 1 por cada 5 páginas escaneadas, y
          cada pregunta sobre él 3 o 6. Una imagen o anuncio con IA gasta de 1 a 17 créditos según el modelo, y un video de 10 segundos, de 28 a 347. Generar Word o PDF no gasta créditos.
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
                    <th className="px-4 py-3 text-right">{tipo !== "texto" ? "Créditos" : "USD con IVA"}</th>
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
                        <span className="font-semibold">
                          {m.creditos ? `${m.creditos} ${m.creditos === 1 ? "crédito" : "créditos"}` : `$${formatoPrecioModelo(m.precio)}`}
                        </span>
                        <span className="block text-xs text-[var(--color-texto-mute)]">{m.unidad}</span>
                        {m.creditos10s !== undefined && (
                          <span className="block text-xs text-[var(--color-texto-mute)]">{m.creditos10s} créditos el de 10 s</span>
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
              Sí. Los planes y extras están en pesos mexicanos con el 16 % de IVA ya incluido: lo que ves es lo que
              pagas. El saldo prepago está en dólares y a la recarga se le suma el IVA.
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
              Meta (la empresa dueña de WhatsApp) cobra los mensajes según su tarifa. Pagarlo directo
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
            Probar gratis {DIAS_PRUEBA} días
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
