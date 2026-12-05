import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BotonFijo } from "@/components/landing/BotonFijo";
import { CuatroP } from "@/components/landing/capacitacion/CuatroP";
import { PerfilEjemplo } from "@/components/landing/capacitacion/PerfilEjemplo";
import { RecorridoAds } from "@/components/landing/capacitacion/RecorridoAds";
import { Reserva } from "@/components/landing/capacitacion/Reserva";
import { Giros, type Giro } from "@/components/landing/Giros";
import { VideoLanding } from "@/components/landing/VideoLanding";
import { AHORRO_PAQUETE, PRECIO_PAQUETE, PRECIO_SESION, VIDEO_PROPIO, VIDEO_YOUTUBE } from "@/lib/landing-capacitacion";
import { metadataPagina } from "@/lib/metadata-pagina";
import { SERVICIOS } from "@/lib/servicios";
import { NOMBRE_SITIO, URL_SITIO, URL_WHATSAPP } from "@/lib/sitio";

// Landing de venta: misma URL que tenía la ficha del servicio, sin menú ni pie.
const RUTA = "/servicios/capacitacion-marketing-digital";
const SERVICIO = SERVICIOS.find((s) => s.slug === "capacitacion-marketing-digital")!;

export const metadata: Metadata = metadataPagina({ titulo: SERVICIO.tituloSeo, descripcion: SERVICIO.descripcionSeo, ruta: RUTA });

const GIROS: Giro[] = [
  { boton: "Soy abogado", titulo: "Tu experiencia ya existe. Hagamos que se vea", texto: "Muchos despachos viven de recomendaciones. Ordenamos cómo se presenta el tuyo.", puntos: ["Explicar tu materia sin tecnicismos", "Responder las dudas que llegan a tu oficina", "Anunciarte sin prometer resultados"] },
  { boton: "Soy psicólogo", titulo: "Comunica con respeto, sin exponer a nadie", texto: "No necesitas bailar ni contar casos para que te conozcan.", puntos: ["Temas que sí puedes tratar en público", "Una presentación cálida y clara", "Cómo se pide una cita contigo"] },
  { boton: "Soy nutriólogo", titulo: "Menos publicaciones y más claridad", texto: "Compites con consejos gratis. Mostramos por qué ir contigo.", puntos: ["Diferenciarte de las recetas sueltas", "Contenido sin fotos de antes y después", "Anuncios en la zona que atiendes"] },
  { boton: "Tengo un negocio", titulo: "Entiende en qué se va cada peso", texto: "Si ya pagaste anuncios y no supiste qué funcionó, empezamos por ahí.", puntos: ["Qué producto conviene anunciar", "A quién mostrárselo", "Cómo leer si funcionó"] },
];

const PREGUNTAS: [string, string][] = [
  ["¿Necesito experiencia?", "No. Empezamos desde crear la cuenta, a tu ritmo y con palabras sencillas."],
  ["¿Es en grupo?", "No. La sesión es solo contigo y trabajamos con tu caso."],
  ["¿Cómo se toma la sesión?", "Por videollamada. Cada sesión dura una hora."],
  ["¿Qué necesito tener listo?", "Tus redes sociales y una computadora o celular con internet."],
  ["¿Puedo tomar solo una sesión?", `Sí, por $${PRECIO_SESION} con IVA incluido. Las tres juntas cuestan $${PRECIO_PAQUETE}.`],
  ["¿El precio incluye el presupuesto de mis anuncios?", "No. Ese dinero lo pagas directo a Meta y tú decides cuánto."],
  ["¿Ustedes manejan mis anuncios?", "No en este servicio. Te enseñamos a hacerlo con tu propia cuenta."],
  ["¿Me garantizan clientes?", "No. Te llevas una estrategia, tu cuenta lista y sabes cómo medir lo que haces."],
  ["¿Y si me quedan dudas?", "Las respondemos por WhatsApp durante 30 días, contados desde tu primera sesión."],
  ["¿Cómo pago?", "Con tarjeta en línea a través de Stripe o por transferencia."],
  ["¿Las sesiones del paquete vencen?", "No. Agendas cada sesión cuando te acomode."],
  ["¿En qué se distingue del taller de la Biblioteca?", "El taller es un video que ves por tu cuenta. La asesoría se hace contigo, con tus redes y tu cuenta."],
];

function datosEstructurados() {
  const url = `${URL_SITIO}${RUTA}`;
  const oferta = (name: string, price: number) => ({ "@type": "Offer", name, price, priceCurrency: "MXN", url });
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#servicio`,
        name: SERVICIO.nombre,
        serviceType: "Asesoría de marketing digital y Meta Ads",
        description: SERVICIO.descripcionSeo,
        url,
        provider: { "@id": `${URL_SITIO}/#organizacion` },
        areaServed: { "@type": "Country", name: "México" },
        offers: [oferta("Una sesión", PRECIO_SESION), oferta("Tres sesiones", PRECIO_PAQUETE)],
      },
      { "@type": "FAQPage", mainEntity: PREGUNTAS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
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

export default function LandingCapacitacion() {
  return (
    <div className="landing capa">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datosEstructurados()).replace(/</g, "\\u003c") }} />
      <main>
<section className="hero">
  <div className="w top"><div className="logo"><Image src="/logo.png" alt="" width={38} height={38} /><b>LexyonDigital</b></div></div>
  <div className="w g">
    <div>
      <h1>Publicas, ¿pero te escriben?</h1>
      <p className="lead">Asesoría uno a uno por videollamada: revisamos tu estrategia, la diseñamos con las 4P y te enseñamos Meta Ads paso a paso.</p>
      <div className="dos">
        <a className="btn" data-ubicacion="cta_portada" data-accion="agendar" href="#agendar">Agendar mi sesión</a>
        <a className="btn otro" data-ubicacion="info_portada" data-accion="informacion" href="#agendar">Recibir información gratis</a>
      </div>
      <p className="nota">${PRECIO_SESION} por sesión de una hora o tres por ${PRECIO_PAQUETE}, IVA incluido.</p>
    </div>
    <div>
      <VideoLanding youtube={VIDEO_YOUTUBE} propio={VIDEO_PROPIO} tema="asesoría de marketing digital y Meta Ads" />
      {!VIDEO_YOUTUBE && <p className="pie">Imagen y voz generadas con IA.</p>}
    </div>
  </div>
</section>

<section className="sec dolor"><div className="w">
  <div className="g">
    <div>
      <h2>Likes, sí. Clientes, casi no.</h2>
      <ul>
        <li>Publicas lo que se te ocurre ese día.</li>
        <li>Le pusiste dinero a una publicación y no supiste si sirvió.</li>
        <li>Buscas cómo hacerlo y todos hablan en otro idioma.</li>
      </ul>
    </div>
    <div className="cuenta" role="img" aria-label="Ejemplo: una publicación con 38 Me gusta y cero mensajes nuevos">
      <div><b>38</b><span>Me gusta</span></div>
      <div><b>0</b><span>mensajes nuevos</span></div>
      <p className="pie">Números de ejemplo.</p>
    </div>
  </div>
  <p className="quiebre">No es que no sepas de lo tuyo. Es que nadie te explicó esto con calma.</p>
</div></section>

<section className="sec diag"><div className="w g">
  <div>
    <h2>Primero vemos qué está pasando</h2>
    <p className="lead">Revisamos qué publicas, cómo lo publicas y qué tipo de contenido usas. Te decimos qué conservar, qué cambiar y qué dejar de hacer.</p>
  </div>
  <PerfilEjemplo />
</div></section>

<section className="sec como"><div className="w">
  <h2>Tres sesiones, una hora cada una</h2>
  <ol>
    <li><h3>Diagnóstico de tu estrategia digital</h3><p>Analizamos tus redes: qué publicas, cómo y para quién.</p><p className="llevas"><b>Te llevas</b> la lista de qué conservar, cambiar y dejar de hacer.</p></li>
    <li><h3>Tu estrategia con las 4P</h3><p>Producto, precio, plaza y promoción, más tu cliente ideal.</p><p className="llevas"><b>Te llevas</b> tu estrategia de marketing en una hoja.</p></li>
    <li><h3>Meta Ads paso a paso</h3><p>Tu cuenta, tus publicaciones, tu campaña y la segmentación de tu cliente ideal.</p><p className="llevas"><b>Te llevas</b> tu cuenta lista y tu primera campaña armada contigo.</p></li>
  </ol>
  <p className="sigue">Y resolvemos tus dudas por WhatsApp durante 30 días desde tu primera sesión.</p>
</div></section>

<section className="sec cuatrop"><div className="w">
  <h2>Cuatro preguntas que ordenan tu negocio</h2>
  <p className="lead">Son las 4P del marketing. Toca cada una y piensa en tu caso.</p>
  <CuatroP />
</div></section>

<section className="sec meta4"><div className="w">
  <h2>¿Buscas un curso de Meta Ads? Aquí lo haces con tu propia cuenta</h2>
  <p className="lead">Tú haces cada paso y nosotros te guiamos, pantalla por pantalla.</p>
  <RecorridoAds />
</div></section>

<section className="sec giros"><div className="w">
  <h2>Trabajamos con tu caso</h2>
  <Giros giros={GIROS} />
</div></section>

<section className="sec uno"><div className="w g">
  <h2>Solo tú en la videollamada</h2>
  <dl>
    <div><dt>A tu ritmo</dt><dd>Preguntas lo que quieras y se repite las veces que haga falta.</dd></div>
    <div><dt>Con tu negocio</dt><dd>Trabajamos con tus redes y tu cuenta, no con un ejemplo ajeno.</dd></div>
    <div><dt>Con quien te contesta después</dt><dd>Durante 30 días desde tu primera sesión resolvemos tus dudas por WhatsApp.</dd></div>
  </dl>
</div></section>

<section className="sec planes" id="planes"><div className="w">
  <h2>Elige cómo empezar</h2>
  <div className="pl dos-p">
    <div className="plan">
      <h3>Una sesión</h3>
      <div className="p">${PRECIO_SESION} <small>MXN, IVA incluido</small></div>
      <ul><li>Una hora por videollamada, solo contigo</li><li>Para una duda concreta</li><li>Dudas por WhatsApp durante 30 días</li></ul>
      <a className="btn" data-ubicacion="cta_una" data-accion="agendar" data-opcion="una" href="#agendar">Agendar una sesión</a>
    </div>
    <div className="plan top1">
      <span className="pop">Ahorras ${AHORRO_PAQUETE}</span>
      <h3>Tres sesiones</h3>
      <div className="p">${PRECIO_PAQUETE} <small>MXN, IVA incluido</small></div>
      <ul><li>Diagnóstico, 4P y Meta Ads paso a paso</li><li>Tres horas por videollamada, solo contigo</li><li>Sales con estrategia y tu primera campaña</li><li>Dudas por WhatsApp durante 30 días</li></ul>
      <a className="btn" data-ubicacion="cta_tres" data-accion="agendar" data-opcion="tres" href="#agendar">Agendar mis tres sesiones</a>
    </div>
  </div>
  <p className="nota">Pagas con tarjeta en línea (Stripe) o por transferencia. Las sesiones del paquete no vencen. No incluye el presupuesto de tus anuncios, que pagas directo a Meta.</p>
</div></section>

<section className="sec faq"><div className="w g">
  <h2>Lo que todos preguntan</h2>
  <div>
    {PREGUNTAS.map(([q, a], n) => (
      <details key={q} open={n === 0}><summary>{q}</summary><p>{a}</p></details>
    ))}
  </div>
</div></section>

<section className="sec reserva" id="agendar"><div className="w">
  <h2>Da el primer paso</h2>
  <p className="lead">Elige día y hora, o recibe gratis el PDF con toda la información.</p>
  <Reserva />
  <p className="nota ayuda">¿Prefieres que te ayudemos? <a data-ubicacion="whatsapp" href={`${URL_WHATSAPP}?text=${encodeURIComponent("Hola, quiero agendar una sesión de la Capacitación en Marketing Digital.")}`} target="_blank" rel="noreferrer">Escríbenos por WhatsApp</a> y te agendamos.</p>
</div></section>
      </main>
      <footer className="legal"><div className="w">
        <span>© {new Date().getFullYear()} LexyonDigital</span>
        <Link href="/privacidad">Aviso de privacidad</Link>
        <Link href="/terminos">Términos y condiciones</Link>
        <span className="marcas">Facebook, Instagram, WhatsApp y Meta son marcas de Meta Platforms, Inc. LexyonDigital es una empresa independiente. No se garantiza un número de clientes ni de ventas.</span>
      </div></footer>
      <BotonFijo href="#agendar" texto="Agendar mi sesión" />
    </div>
  );
}
