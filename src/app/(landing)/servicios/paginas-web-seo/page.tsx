import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BotonFijo } from "@/components/landing/BotonFijo";
import { PLANES_EXPRESS, PLANES_PAGO_UNICO, PLANES_TODO_EN_UNO, enlaceWhatsappPagina, type PlanPagina } from "@/lib/landing-paginas-web";
import { metadataPagina } from "@/lib/metadata-pagina";
import { SERVICIOS } from "@/lib/servicios";
import { NOMBRE_SITIO, URL_SITIO } from "@/lib/sitio";

// Landing de venta de páginas web: misma URL que tenía la ficha del servicio,
// sin menú ni pie. Al ser un segmento fijo, gana sobre (site)/servicios/[slug].
// Tres secciones: portada (aquí irá un video), los planes (Todo en uno, pago
// único y Express) y el diferenciador.
// Todos los botones abren el WhatsApp de LexyonDigital (lo atiende el agente).
const RUTA = "/servicios/paginas-web-seo";
const SERVICIO = SERVICIOS.find((s) => s.slug === "paginas-web-seo")!;
const TITULO = "Páginas web con agente de IA en WhatsApp | LexyonDigital";
const DESCRIPCION = "Tu página web hecha por diseñadores, con 3 propuestas para elegir, dominio y hosting, y un agente de IA que atiende tu WhatsApp. Desde $899 IVA incluido.";

export const metadata: Metadata = metadataPagina({ titulo: TITULO, descripcion: DESCRIPCION, ruta: RUTA });

const DIFERENCIAS: { tema: string; constructor: string; nosotros: string }[] = [
  { tema: "Quién la hace", constructor: "Tú, con una plantilla, en tus ratos libres", nosotros: "Un diseñador, y tú solo eliges y apruebas" },
  { tema: "Diseño", constructor: "La misma plantilla que usan miles de negocios", nosotros: "3 propuestas hechas para tu negocio" },
  { tema: "Cuando alguien te escribe", constructor: "Contestas tú, cuando puedes", nosotros: "Un agente de IA contesta en WhatsApp al momento, de día y de noche (Todo en uno)" },
  { tema: "Clientes", constructor: "Los mensajes se pierden entre chats", nosotros: "Cada persona queda en tu CRM con su seguimiento (Todo en uno)" },
  { tema: "Google", constructor: "Lo configuras tú, si sabes cómo", nosotros: "SEO básico listo en Sitio Negocio y Sitio Pro" },
  { tema: "Ayuda", constructor: "Centro de ayuda y tickets", nosotros: "Personas en México, por WhatsApp" },
];

function datosEstructurados() {
  const url = `${URL_SITIO}${RUTA}`;
  const ofertas = [...PLANES_TODO_EN_UNO, ...PLANES_PAGO_UNICO, ...PLANES_EXPRESS].map((p) => ({
    "@type": "Offer",
    name: p.modalidad === "express" ? p.nombre : `${p.nombre} · ${p.modalidad === "todo_en_uno" ? "Todo en uno" : "Pago único"}`,
    price: p.precioPrincipal.replace(/[$,]/g, ""),
    priceCurrency: "MXN",
    url,
  }));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#servicio`,
        name: SERVICIO.nombre,
        serviceType: SERVICIO.palabraClave,
        description: DESCRIPCION,
        url,
        provider: { "@id": `${URL_SITIO}/#organizacion` },
        areaServed: { "@type": "Country", name: "México" },
        offers: ofertas,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: NOMBRE_SITIO, item: URL_SITIO },
          { "@type": "ListItem", position: 2, name: "Servicios", item: `${URL_SITIO}/#servicios` },
          { "@type": "ListItem", position: 3, name: SERVICIO.nombre, item: url },
        ],
      },
    ],
  };
}

function TarjetaPlan({ plan }: { plan: PlanPagina }) {
  return (
    <div className={plan.destacado ? "plan top1" : "plan"}>
      {plan.destacado && <span className="pop">Recomendado</span>}
      <h3>{plan.nombre}</h3>
      <div>
        <div className="p">{plan.precioPrincipal}</div>
        <p className="pw-detalle">{plan.detallePrecio}</p>
      </div>
      <ul className="pw-formas">
        {plan.otrasFormas.map((f) => <li key={f}>{f}</li>)}
      </ul>
      <ul>
        {plan.incluye.map((i) => <li key={i}>{i}</li>)}
      </ul>
      <a className="btn" data-ubicacion={`cta_${plan.clave}`} href={enlaceWhatsappPagina(plan)} target="_blank" rel="noreferrer">
        Quiero más información
      </a>
    </div>
  );
}

export default function LandingPaginasWeb() {
  const whatsapp = enlaceWhatsappPagina();
  return (
    <div className="landing">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datosEstructurados()).replace(/</g, "\\u003c") }} />
      <main>
<section className="hero">
  <div className="w top"><div className="logo"><Image src="/logo.png" alt="" width={38} height={38} /><b>LexyonDigital</b></div></div>
  <div className="w pw-hero">
    {/* Aquí irá el video de la portada. */}
    <p className="pw-ceja">Páginas web hechas por diseñadores · con agente de IA</p>
    <h1>Tu página web vende por ti, incluso mientras duermes</h1>
    <p className="lead">
      Cada día, alguien busca lo que vendes y termina comprándole a otro porque no te encontró o nadie le contestó.
      Nosotros diseñamos tu página, te damos 3 propuestas para que elijas la que más te guste y conectamos un agente de IA
      que responde tu WhatsApp al momento. Tú solo apruebas.
    </p>
    <ul className="pw-chips">
      <li>3 propuestas de diseño</li>
      <li>Dominio y hosting el primer año</li>
      <li>Agente de IA en WhatsApp</li>
    </ul>
    <a className="btn" data-ubicacion="cta_portada" href={whatsapp} target="_blank" rel="noreferrer">Quiero más información</a>
    <p className="nota">Te atendemos por WhatsApp. Sin compromiso.</p>
  </div>
</section>

<section className="sec planes" id="planes"><div className="w">
  <h2>Elige cómo quieres tu página</h2>
  <p className="lead pw-sub">Precios en pesos mexicanos con IVA incluido.</p>

  <div className="pw-grupo">
    <h3 className="pw-titulo">Todo en uno <span>Página + agente de IA, sin pago inicial</span></h3>
    <p className="pw-explica">Tu página con la plataforma Esencial incluida: el agente de IA contesta tu WhatsApp, agenda citas y guarda a cada cliente. Se contrata por 12 meses.</p>
    <div className="pl">{PLANES_TODO_EN_UNO.map((p) => <TarjetaPlan key={p.clave} plan={p} />)}</div>
  </div>

  <div className="pw-grupo">
    <h3 className="pw-titulo">Pago único <span>La página es tuya</span></h3>
    <p className="pw-explica">Pagas la página una vez. El primer año incluye dominio y hosting; desde el segundo, la renovación cuesta $1,190 al año. El agente de IA lo puedes sumar cuando quieras desde $289 al mes.</p>
    <div className="pl">{PLANES_PAGO_UNICO.map((p) => <TarjetaPlan key={p.clave} plan={p} />)}</div>
  </div>

  <div className="pw-grupo">
    <h3 className="pw-titulo">Express <span>Tu página lista en días, al mejor precio</span></h3>
    <p className="pw-explica">Partimos de una plantilla de tu giro y la adaptamos con IA a tu negocio, sin diseño a la medida. Tú nos mandas textos, logo y fotos; nosotros la revisamos y la publicamos. El dominio va aparte y el agente de IA lo puedes sumar cuando quieras desde $289 al mes.</p>
    <div className="pl pw-dos">{PLANES_EXPRESS.map((p) => <TarjetaPlan key={p.clave} plan={p} />)}</div>
  </div>

  <p className="nota">
    Los pagos a 3 y 6 meses son con tarjeta de crédito de bancos participantes y su precio total es mayor que el de contado: no son
    meses sin intereses. El plan Todo en uno mes a mes se contrata por 12 meses. Cambios adicionales: $290 cada uno. Las páginas Express
    se pagan de contado; si en los siguientes 12 meses quieres Landing o Sitio Negocio, te tomamos a cuenta lo que pagaste. Condiciones
    completas en los <Link href="/terminos#paginas-web">Términos y Condiciones</Link>.
  </p>
</div></section>

<section className="sec pw-dif"><div className="w">
  <h2>No es otra plantilla. Es una página que trabaja para tu negocio.</h2>
  <p className="lead pw-sub">Los constructores de páginas te dan las herramientas; tú pones el tiempo. Con nosotros, lo hace un equipo y tu página llega conectada a tus clientes.</p>
  <div className="pw-tabla" role="table" aria-label="Comparación entre hacerla tú en un constructor y con LexyonDigital">
    <div className="pw-fila pw-cab" role="row"><span role="columnheader"></span><span role="columnheader">Hacerla tú en un constructor</span><span role="columnheader">Con LexyonDigital</span></div>
    {DIFERENCIAS.map((d) => (
      <div className="pw-fila" role="row" key={d.tema}>
        <b role="rowheader">{d.tema}</b>
        <span role="cell">{d.constructor}</span>
        <span role="cell" className="pw-si">{d.nosotros}</span>
      </div>
    ))}
  </div>
  <p className="sello"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l8 3v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10v-6z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><path d="M8.3 12l2.6 2.6 4.8-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg><span>Somos Proveedor de Tecnología de Meta (Tech Provider): la conexión con WhatsApp es oficial.</span></p>
  <a className="btn pw-cierre" data-ubicacion="cta_cierre" href={whatsapp} target="_blank" rel="noreferrer">Quiero más información</a>
</div></section>
      </main>
      <footer className="legal"><div className="w">
        <span>© {new Date().getFullYear()} LexyonDigital</span>
        <Link href="/privacidad">Aviso de privacidad</Link>
        <Link href="/terminos">Términos y condiciones</Link>
        <span className="marcas">WhatsApp y Meta son marcas de Meta Platforms, Inc. LexyonDigital es una empresa independiente.</span>
      </div></footer>
      <BotonFijo href={whatsapp} texto="Quiero más información" />
    </div>
  );
}
