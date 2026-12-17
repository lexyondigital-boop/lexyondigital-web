import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BotonFijo } from "@/components/landing/BotonFijo";
import { DemoChat } from "@/components/landing/DemoChat";
import { Giros } from "@/components/landing/Giros";
import { VideoLanding } from "@/components/landing/VideoLanding";
import { VIDEO_PROPIO, VIDEO_YOUTUBE, VIGENCIA_OFERTA } from "@/lib/landing-agentes-ia";
import { metadataPagina } from "@/lib/metadata-pagina";
import { PAQUETES, pesos, type Paquete } from "@/lib/planes";
import { SERVICIOS } from "@/lib/servicios";
import { NOMBRE_SITIO, URL_SITIO, URL_WHATSAPP } from "@/lib/sitio";

// Landing de venta: misma URL que tenía la ficha del servicio, sin menú ni pie.
// Al ser un segmento fijo, gana sobre (site)/servicios/[slug].
const RUTA = "/servicios/automatizacion-agentes-ia";
const SERVICIO = SERVICIOS.find((s) => s.slug === "automatizacion-agentes-ia")!;
const DESCRIPCION = "Agente de IA que responde tu WhatsApp 24/7, agenda citas y guarda cada cliente en un CRM. Para médicos, abogados y negocios. Prueba gratis 7 días.";

export const metadata: Metadata = metadataPagina({ titulo: SERVICIO.tituloSeo, descripcion: DESCRIPCION, ruta: RUTA });

const RESUMEN_PLAN: Record<Paquete["clave"], string[]> = {
  esencial: ["1 usuario y 1 número de WhatsApp", "300 créditos de IA al mes para el agente", "1 profesional en agenda", "300 contactos"],
  profesional: ["3 usuarios con permisos", "500 créditos de IA al mes para el agente", "3 profesionales en agenda", "1,000 contactos y campañas por WhatsApp y correo"],
  empresarial: ["10 usuarios y 2 números de WhatsApp", "5,000 créditos de IA al mes para el agente", "20 profesionales en agenda", "Modelo avanzado de IA (Qwen Plus o Terra)"],
};

const PREGUNTAS: [string, string][] = [
  ["¿Es lo mismo que un chatbot?", "No. Un chatbot de menús sigue opciones fijas. El agente entiende lo que escribe el cliente y puede agendar, reagendar o cancelar."],
  ["¿Va a sonar a robot?", "Tú eliges el tono y la forma en que se presenta, y responde con la información que le das."],
  ["¿Puedo intervenir en una conversación?", "Sí. Tu equipo ve todas las conversaciones y puede tomar el control cuando quiera."],
  ["¿La conexión con WhatsApp es oficial?", "Sí. Somos Proveedor de Tecnología de Meta (Tech Provider) y usamos la API oficial de WhatsApp Business."],
  ["¿Puedo seguir usando WhatsApp en mi celular?", "Sí. Sigues usando tu app de WhatsApp Business con el mismo número."],
  ["¿Cuánto pago por las conversaciones?", "Los cargos de WhatsApp los cobra Meta según su tarifa y los pagas directo con tu tarjeta, sin recargos nuestros. La mensualidad de LexyonDigital es aparte."],
  ["¿Necesito saber de tecnología?", `No. En la prueba te asesoramos de forma personalizada y, por tiempo limitado (hasta el ${VIGENCIA_OFERTA}), te lo configuramos gratis al contratar tu primer mes.`],
  ["¿Quién ve las conversaciones?", "Cada cuenta es independiente y solo tu equipo con permisos ve las conversaciones."],
  ["¿Da diagnósticos o asesoría legal?", "No. Informa y agenda; la atención profesional la das tú."],
  ["¿Puedo cancelar?", "Sí, cuando quieras y sin penalización. Si cancelas, tus datos se eliminan a los 30 días."],
];

function datosEstructurados() {
  const url = `${URL_SITIO}${RUTA}`;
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
      },
      {
        "@type": "FAQPage",
        mainEntity: PREGUNTAS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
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

export default function LandingAgentesIA() {
  return (
    <div className="landing">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datosEstructurados()).replace(/</g, "\\u003c") }} />
      <main>
<section className="hero">
  <div className="w top"><div className="logo"><Image src="/logo.png" alt="" width={38} height={38} /><b>LexyonDigital</b></div></div>
  <div className="w g">
    <div>
      <h1>Que ningún cliente se quede sin respuesta en WhatsApp</h1>
      <p className="lead">Un agente de IA responde con la información de tu negocio y agenda, reagenda o cancela citas en tu calendario. De día y de noche.</p>
      <Link className="btn" data-ubicacion="cta_portada" href="/registro">Empezar prueba gratis</Link>
      <p className="nota">7 días gratis, sin tarjeta de crédito.</p>
      <p className="sello"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l8 3v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10v-6z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><path d="M8.3 12l2.6 2.6 4.8-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg><span>Somos Proveedor de Tecnología de Meta (Tech Provider)</span></p>
    </div>
    <div>
      
      <VideoLanding youtube={VIDEO_YOUTUBE} propio={VIDEO_PROPIO} tema="cómo trabaja el agente de IA" />
      {!VIDEO_YOUTUBE && <p className="pie">Imagen y voz generadas con IA.</p>}
    </div>
  </div>
</section>

<section className="sec dolor"><div className="w">
  <div className="g">
    <div>
      <h2>Ellos no esperan. Le escriben al siguiente.</h2>
      <ul>
        <li>Estás con un cliente enfrente y el celular no deja de sonar.</li>
        <li>Contestas en la noche y ya hablaron con alguien más.</li>
        <li>Nunca supiste cuántos te escribieron y se fueron.</li>
      </ul>
    </div>
    <div className="avisos" aria-label="Ejemplo de mensajes sin responder">
      <div className="aviso"><b>Cliente nuevo</b><time>10:14 a. m.</time><p>Buenas, ¿cuánto cuesta la consulta?</p><em>Sin responder</em></div>
      <div className="aviso"><b>Cliente nuevo</b><time>4:37 p. m.</time><p>¿Atienden hoy en la tarde?</p><em>Sin responder</em></div>
      <div className="aviso"><b>Cliente nuevo</b><time>11:02 p. m.</time><p>Hola, ¿tienes cita mañana?</p><em>Sin responder</em></div>
      <p className="pie">Mensajes de ejemplo.</p>
    </div>
  </div>
  <p className="quiebre">No es que no quieras atender. Es que no puedes estar en dos lugares.</p>
</div></section>

<section className="sec demo"><div className="w g"><DemoChat /></div></section>

<section className="sec directo"><div className="w">
  <h2>Se conecta directo al WhatsApp de tu negocio</h2>
  <p className="lead">Vinculas tu número desde la plataforma, en unos minutos. Tus clientes te escriben donde siempre y tú sigues usando tu app de WhatsApp Business en el celular.</p>
  <div className="mapa" role="img" aria-label="El WhatsApp de tu negocio se conecta con el agente de IA, que trabaja con tu calendario, tu CRM y tu equipo">
    <div className="nodo n1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.3-1.2A8.5 8.5 0 1 0 12 3.5z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /><path d="M8.4 10.4h7.2M8.4 13.6h4.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg><b>El WhatsApp de tu negocio</b><span>Tu mismo canal de siempre</span></div>
    <div className="hilo" aria-hidden="true"></div>
    <div className="nodo n2"><i>IA</i><b>Tu agente de IA</b><span>Entiende, responde y agenda</span></div>
    <div className="hilo" aria-hidden="true"></div>
    <div className="ramas"><div><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="3" fill="none" stroke="currentColor" strokeWidth="1.7" /><path d="M3.5 10h17M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg><b>Tu calendario</b></div><div><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="4" fill="none" stroke="currentColor" strokeWidth="1.7" /><path d="M4.5 20c.8-4 3.7-6 7.5-6s6.700 2 7.500 6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg><b>Tu CRM</b></div><div><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8.500" cy="9" r="3.200" fill="none" stroke="currentColor" strokeWidth="1.7" /><circle cx="16.500" cy="10" r="2.600" fill="none" stroke="currentColor" strokeWidth="1.7" /><path d="M2.800 19c.6-3.300 2.800-5 5.700-5s5.100 1.700 5.700 5M15.500 15.200c2.800-.3 4.900 1.100 5.500 3.800" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg><b>Tu equipo</b></div></div>
  </div>
  <div className="meta"><div className="esc"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l8 3v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10v-6z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><path d="M8.3 12l2.6 2.6 4.8-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></div><div>
    <h3>Somos Proveedor de Tecnología de Meta (Tech Provider)</h3>
    <p>Meta aprobó nuestro negocio y nuestra aplicación. Por eso la conexión con WhatsApp es oficial, segura y dentro de sus políticas.</p>
  </div><ul><li>API oficial de WhatsApp Business</li><li>Plantillas aprobadas por Meta</li><li>Cada cuenta es independiente</li></ul></div>
</div></section>

<section className="sec manana"><div className="w">
  <span className="hora">7:00 a. m.</span>
  <h2>Despiertas y tu negocio ya atendió</h2>
  <div className="ben">
    <div><h3>No pierdes clientes</h3><dl>
      <dt>Respuesta inmediata, día y noche</dt><dd>Contesta en segundos, también en fin de semana y en horas pico.</dd>
      <dt>El prospecto llega con sus datos</dt><dd>Pregunta lo que necesitas saber y guarda sus datos de contacto.</dd>
      <dt>Contesta como tu negocio</dt><dd>Usa tus precios, servicios y políticas, en el tono que elijas.</dd>
      <dt>Seguimiento hasta cerrar</dt><dd>Cada prospecto avanza por etapas, con tareas para tu equipo. Desde el plan Profesional.</dd>
    </dl></div>
    <div><h3>Recuperas tu tiempo</h3><dl>
      <dt>Citas sin ida y vuelta</dt><dd>Se conecta con Google Calendar y agenda con tu disponibilidad real, sin empalmes.</dd>
      <dt>Reagenda y cancela</dt><dd>Sin llamadas, a la hora que el cliente lo necesite.</dd>
      <dt>Recordatorios automáticos</dt><dd>Avisa antes de la cita para que confirmen o la muevan.</dd>
      <dt>Adiós a las respuestas repetidas</dt><dd>Precios, ubicación, horarios y formas de pago se contestan solos.</dd>
    </dl></div>
    <div><h3>Ordenas tu negocio</h3><dl>
      <dt>Cada cliente queda registrado</dt><dd>Cada conversación crea o actualiza el contacto en tu CRM.</dd>
      <dt>Todo tu equipo en una bandeja</dt><dd>Ven las mismas conversaciones y toman el control cuando quieran.</dd>
      <dt>Automatizaciones</dt><dd>Seguimientos, avisos internos y recordatorios salen solos.</dd>
      <dt>Sabes qué está pasando</dt><dd>Un tablero con la atención, las citas y los contactos.</dd>
    </dl></div>
  </div>
</div></section>

<section className="sec giros"><div className="w">
  <h2>Hecho para tu forma de trabajar</h2>
  <Giros />
</div></section>

<section className="sec como"><div className="w">
  <h2>Empieza en tres pasos</h2>
  <ol>
    <li><h3>Conecta tu WhatsApp</h3><p>Vinculas tu número con WhatsApp Business de Meta desde la plataforma.</p></li>
    <li><h3>Enséñale tu negocio</h3><p>Cargas servicios, horarios y respuestas frecuentes. Te asesoramos en la prueba y, por tiempo limitado (hasta el {VIGENCIA_OFERTA}), te lo configuramos gratis al contratar.</p></li>
    <li><h3>Actívalo y mide</h3><p>Empieza a atender y tú ves cada conversación, cita y contacto.</p></li>
  </ol>
</div></section>

<section className="sec recibes"><div className="w">
  <h2>Todo esto recibes</h2>
  <div className="caja">
    <div className="g1"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="6.5" y="2.5" width="11" height="19" rx="2.8" /><path d="M10.500 18.500h3" /></svg><h3>Sigue usando tu app de WhatsApp Business</h3><p>Con el mismo número, en tu celular. El agente atiende y tú escribes cuando quieras.</p></div>
    <div className="g2"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><rect x="2.800" y="13" width="4.200" height="6" rx="1.800" /><rect x="17" y="13" width="4.200" height="6" rx="1.800" /><path d="M19 19c0 1.800-2 2.700-5 2.700" /></svg><h3>Sin costo de implementación</h3><p>Te ayudamos con la conexión con Meta, el agente de IA, las plantillas y los flujos. En la prueba te asesoramos de forma personalizada, sin costo.</p></div>
    <div><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3.5" y="5" width="17" height="15" rx="3" /><path d="M3.5 10h17M8 3v4M16 3v4M8.500 14.700l2.300 2.300 4.200-4.300" /></svg><h3>Conexión con Google Calendar</h3><p>Las citas caen en el calendario que ya usas.</p></div>
    <div><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="6.5" y="2.5" width="11" height="19" rx="2.8" /><path d="M12 7v6.500M9.200 11l2.800 2.800 2.800-2.800M9.500 17.500h5" /></svg><h3>App para Android, gratis</h3><p>Te enviamos el enlace para descargarla y atiendes desde el celular.</p></div>
    <div><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="2.800" y="5" width="18.400" height="14" rx="3" /><path d="M2.800 9.800h18.400M6.500 15h4" /></svg><h3>Le pagas directo a Meta</h3><p>Los cargos de WhatsApp van con su tarifa oficial, sin recargos nuestros.</p></div>
    <div><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3.500" y="9" width="17" height="11.500" rx="2" /><path d="M3.500 13h17M12 9v11.500M12 9c-5 0-5.500-5.500-2.500-5.500C11.300 3.500 12 9 12 9zM12 9c5 0 5.500-5.500 2.500-5.500C12.700 3.500 12 9 12 9z" /></svg><h3>7 días gratis con el plan Esencial</h3><p>Pruebas el agente, la agenda y el CRM sin tarjeta.</p></div>
  </div>
  <Link className="btn" data-ubicacion="cta_recibes" href="/registro">Empezar prueba gratis</Link>
</div></section>

<section className="sec planes" id="planes"><div className="w">
  <h2>Elige tu plan. Pruébalo gratis primero.</h2>
  <p className="lead oferta">Precios con IVA incluido. Sin costo de implementación y sin plazo forzoso.</p>
  <div className="pl">
    {PAQUETES.map((p) => (
      <div key={p.clave} className={p.destacado ? "plan top1" : "plan"}>
        {p.destacado && <span className="pop">El más popular</span>}
        <h3>{p.nombre}</h3>
        <div className="p">{pesos(p.mensual)} <small>MXN al mes, IVA incluido</small></div>
        <ul>
          {RESUMEN_PLAN[p.clave].map((r) => <li key={r}>{r}</li>)}
          <li className="gr">Sin costo de implementación</li>
        </ul>
        <Link className="btn" data-ubicacion={`cta_${p.clave}`} href={`/registro?plan=${p.clave}`}>{p.clave === "esencial" ? "Probar Esencial gratis" : `Empezar con ${p.nombre}`}</Link>
      </div>
    ))}
  </div>
  <p className="nota">7 días gratis, sin tarjeta de crédito. Los cargos de WhatsApp los pagas directo a Meta. Algunos modelos de IA gastan más de una respuesta. La configuración es gratis por tiempo limitado, al contratar tu primer mes hasta el {VIGENCIA_OFERTA}, en los tres planes; incluye conexión con Meta, agente de IA, plantillas y flujos.</p>
</div></section>

<section className="sec faq"><div className="w g">
  <h2>Lo que todos preguntan</h2>
  <div>
    {PREGUNTAS.map(([q, a], n) => (
      <details key={q} open={n === 0}><summary>{q}</summary><p>{a}</p></details>
    ))}
  </div>
</div></section>

<section className="cierre"><div className="w"><div className="in">
  <h2>Esta noche alguien te va a escribir. ¿Quién le contesta?</h2>
  <p className="lead">Conecta tu WhatsApp y deja que el agente atienda mientras trabajas o descansas.</p>
  <Link className="btn" data-ubicacion="cta_cierre" href="/registro">Empezar prueba gratis</Link>
  <p className="nota">7 días gratis, sin tarjeta de crédito. ¿Dudas? <a className="t" data-ubicacion="whatsapp" href={URL_WHATSAPP} target="_blank" rel="noreferrer">Escríbenos por WhatsApp</a> o <Link className="t" data-ubicacion="agenda" href="/agenda">agenda una demo</Link>.</p>
</div></div></section>
      </main>
      <footer className="legal"><div className="w">
        <span>© {new Date().getFullYear()} LexyonDigital</span>
        <Link href="/privacidad">Aviso de privacidad</Link>
        <Link href="/terminos">Términos y condiciones</Link>
        <span className="marcas">WhatsApp y Meta son marcas de Meta Platforms, Inc. LexyonDigital es una empresa independiente.</span>
      </div></footer>
      <BotonFijo />
    </div>
  );
}
