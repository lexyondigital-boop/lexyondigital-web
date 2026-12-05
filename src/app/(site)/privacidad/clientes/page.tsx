import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/LegalLayout";
import { metadataPagina } from "@/lib/metadata-pagina";
import {
  ACTUALIZADO_AVISOS,
  Autoridades,
  Cambios,
  Contacto,
  Cookies,
  CorreoPrivacidad,
  DerechosArco,
  EnlacesExternos,
  FueraDeMexico,
  Glosario,
  Indice,
  Proveedores,
  Responsable,
  Seguridad,
  TablaAncha,
} from "@/components/legal/AvisoPartes";

export const metadata: Metadata = metadataPagina({
  titulo: "Aviso de privacidad clientes — LexyonDigital",
  descripcion:
    "Cómo trata LexyonDigital los datos de quienes buscan abogado o contador en LexyonLegal y LexyonContable: solicitudes a profesionales, WhatsApp, cookies y derechos ARCO.",
  ruta: "/privacidad/clientes",
});

const SECCIONES = [
  { id: "responsable", titulo: "Quién es el responsable" },
  { id: "papeles", titulo: "LexyonDigital y el profesional que eliges" },
  { id: "obtencion", titulo: "Cómo obtenemos tus datos" },
  { id: "usos", titulo: "Para qué usamos tus datos" },
  { id: "secundarias", titulo: "Finalidades secundarias y cómo negarte" },
  { id: "compartimos", titulo: "Con quién compartimos tus datos" },
  { id: "extranjero", titulo: "Datos fuera de México" },
  { id: "arco", titulo: "Tus derechos y cómo ejercerlos" },
  { id: "conservacion", titulo: "Cuánto tiempo conservamos tus datos" },
  { id: "seguridad", titulo: "Cómo protegemos tus datos" },
  { id: "cookies", titulo: "Cookies" },
  { id: "enlaces", titulo: "Enlaces a otros sitios" },
  { id: "cambios", titulo: "Cambios a este aviso" },
  { id: "contacto", titulo: "Contacto" },
  { id: "anexo", titulo: "Anexo: actividades, datos y plazos" },
  { id: "glosario", titulo: "Glosario" },
];

const n = (id: string) => SECCIONES.findIndex((s) => s.id === id) + 1;
const T = ({ id }: { id: string }) => (
  <h2 id={id} className="scroll-mt-24">
    {n(id)}. {SECCIONES[n(id) - 1].titulo}
  </h2>
);

const ANEXO: [string, string, string][] = [
  ["Buscar en el directorio", "Ninguno (los filtros de estado y especialidad no se asocian a ti)", "No guardamos datos tuyos"],
  [
    "Solicitud a un profesional",
    "Nombre, teléfono, correo (opcional), mensaje y perfil al que escribiste",
    "Mientras exista el perfil del profesional y hasta 12 meses después de que se dé de baja. La copia que recibe el profesional la conserva él, conforme a su propio aviso",
  ],
  [
    "Seguimiento de tu solicitud",
    "Los mismos datos, como contacto en el CRM de LexyonDigital",
    "Mientras sea necesario para dar seguimiento a tu solicitud o hasta que nos pidas borrarlos",
  ],
  ["Conversaciones con nosotros", "Número de WhatsApp, nombre de perfil, correo y mensajes", "Mientras sea necesario para atenderte o hasta que nos pidas borrarlas"],
  ["Seguridad de formularios", "Dirección IP cifrada; verificación anti-robots", "IP cifrada: 12 meses"],
  ["Preferencia de cookies", "Si aceptaste o rechazaste (en tu navegador)", "12 meses"],
  ["Medición del sitio", "Identificadores de cookies, páginas vistas", "Solo con tu consentimiento; según la Política de Cookies (hasta 2 años)"],
];

export default function AvisoClientesPage() {
  return (
    <LegalLayout titulo="Aviso de privacidad clientes" actualizado={ACTUALIZADO_AVISOS}>
      <p>
        Este aviso es para las personas que <strong>buscan un abogado o un contador</strong> en{" "}
        <Link href="/abogados">LexyonLegal</Link> y <Link href="/contadores">LexyonContable</Link>: quienes visitan el directorio,
        envían una solicitud a un profesional o nos escriben por WhatsApp o correo. Te explica qué datos tratamos, para qué, con
        quién los compartimos, cuánto tiempo los guardamos y cómo ejercer tus derechos, conforme a la Ley Federal de Protección de
        Datos Personales en Posesión de los Particulares (LFPDPPP).
      </p>
      <p>
        Si eres abogado o contador, consulta el <Link href="/privacidad/profesionales">Aviso de privacidad profesionales</Link>.
      </p>

      <Indice secciones={SECCIONES} />

      <T id="responsable" />
      <Responsable />

      <T id="papeles" />
      <p>
        LexyonDigital opera el directorio y te conecta con el profesional que eliges. <strong>No prestamos servicios legales ni
        contables</strong>: la asesoría, los honorarios y el pago los acuerdas directamente con el profesional.
      </p>
      <ul>
        <li>
          <strong>LexyonDigital es responsable</strong> de los datos que nos das en el sitio o por nuestros canales, y de la copia
          que guardamos de tu solicitud.
        </li>
        <li>
          <strong>El profesional que eliges es responsable</strong> de los datos que le hacemos llegar desde que los recibe, y de
          todo lo que le compartas después al atenderte. Él debe tratarlos conforme a la ley y a su propio aviso de privacidad.
        </li>
        <li>
          Si el profesional usa la plataforma LexyonDigital para guardar a sus clientes, nosotros solo almacenamos esos datos por
          su cuenta (somos su encargado) y no los usamos para nada más.
        </li>
      </ul>

      <T id="obtencion" />
      <h3>Directamente de ti</h3>
      <ul>
        <li>
          Cuando envías una solicitud a un profesional desde su perfil: tu nombre, teléfono, correo (opcional) y el mensaje que
          escribes.
        </li>
        <li>Cuando nos escribes por WhatsApp: tu número, tu nombre de perfil y tus mensajes.</li>
        <li>Cuando nos escribes por correo: tu correo, tu nombre y lo que nos cuentas.</li>
      </ul>
      <h3>De forma automática</h3>
      <ul>
        <li>La dirección IP desde la que envías la solicitud, que guardamos cifrada (no la dirección original) para prevenir abusos.</li>
        <li>La verificación anti-robots de Cloudflare Turnstile en el formulario.</li>
        <li>Cookies de medición de Google, solo si las aceptas (sección {n("cookies")}).</li>
      </ul>
      <p>
        No obtenemos datos tuyos de otras fuentes. Para buscar en el directorio no necesitas cuenta ni darnos ningún dato.
      </p>

      <T id="usos" />
      <p>
        Las finalidades de esta sección son <strong>primarias</strong>: las necesitamos para atender lo que nos pides. Las
        secundarias se explican en la sección {n("secundarias")}.
      </p>

      <h3>{n("usos")}.1 Hacer llegar tu solicitud al profesional</h3>
      <p>
        Cuando envías una solicitud, le hacemos llegar tu nombre, teléfono, correo (si lo diste) y tu mensaje{" "}
        <strong>solo al profesional que elegiste</strong>, por correo y como notificación en su panel, y lo agregamos como contacto
        en su CRM para que te llame o te escriba. Lo hacemos con tu consentimiento, que nos das al marcar la casilla del
        formulario.
      </p>

      <h3>{n("usos")}.2 Dar seguimiento a tu solicitud</h3>
      <p>
        Guardamos tu solicitud y la registramos como contacto en el CRM de LexyonDigital (en la línea de LexyonLegal o
        LexyonContable) para saber si el profesional te atendió, ayudarte si no lo hizo y atender cualquier queja o aclaración
        sobre el directorio.
      </p>

      <h3>{n("usos")}.3 Atenderte por WhatsApp o correo</h3>
      <p>
        Usamos lo que nos escribes para responder tus dudas y orientarte hacia un profesional del directorio. En WhatsApp, un
        asistente con inteligencia artificial puede contestar primero; para generar la respuesta, el contenido de la conversación
        se procesa con OpenAI o Anthropic (sección {n("compartimos")}). Una persona del equipo revisa los casos que lo necesitan.
        El asistente no da asesoría legal ni contable.
      </p>

      <h3>{n("usos")}.4 Seguridad y prevención de abuso</h3>
      <p>
        Usamos la IP cifrada y la verificación anti-robots para detectar envíos automáticos, spam o solicitudes falsas y proteger a
        los profesionales del directorio.
      </p>

      <h3>{n("usos")}.5 Lo que no hacemos</h3>
      <ul>
        <li>No te enviamos publicidad por haber enviado una solicitud.</li>
        <li>No compartimos tu solicitud con otros profesionales distintos del que elegiste.</li>
        <li>No creamos perfiles de comportamiento ni tomamos decisiones automatizadas sobre ti.</li>
        <li>No vendemos tus datos.</li>
      </ul>

      <h3>{n("usos")}.6 Datos sensibles y lo que escribes en el mensaje</h3>
      <p>
        <strong>No te pedimos datos sensibles</strong> (salud, religión, opiniones políticas, preferencia sexual, origen étnico, entre
        otros). En el mensaje basta con contar brevemente qué necesitas. Si tu asunto involucra datos sensibles, compártelos
        directamente con el profesional cuando te contacte. Nunca escribas contraseñas, datos de tarjetas o cuentas bancarias, ni
        claves como la e.firma o la contraseña del SAT.
      </p>

      <h3>{n("usos")}.7 Menores de edad</h3>
      <p>
        El directorio está dirigido a personas mayores de 18 años. Si eres menor, pide a tu madre, padre o tutor que haga la
        solicitud por ti.
      </p>

      <T id="secundarias" />
      <p>Estas finalidades no son necesarias para atenderte, pero nos ayudan a mejorar el servicio:</p>
      <ul>
        <li>
          Medir el uso del sitio y la eficacia de nuestros anuncios con Google Analytics 4 y Google Ads, <strong>solo si aceptas las
          cookies</strong>.
        </li>
        <li>Preguntarte, después de tu solicitud, cómo te fue con el profesional o con el directorio (encuestas de satisfacción).</li>
      </ul>
      <p>
        Puedes negarte cuando quieras, sin que eso afecte tu solicitud: escribe a <CorreoPrivacidad /> con el asunto
        &quot;Finalidades secundarias&quot;, o simplemente dinos por WhatsApp que no quieres más mensajes. Para las cookies, pulsa
        &quot;Rechazar&quot; en el aviso de cookies o usa &quot;Preferencias de cookies&quot; al pie de cada página.
      </p>

      <T id="compartimos" />
      <h3>El profesional que elegiste</h3>
      <p>Solo él recibe tu solicitud (sección {n("usos")}.1). A partir de ahí, es responsable de tus datos.</p>
      <h3>Proveedores</h3>
      <Proveedores />
      <h3>Autoridades</h3>
      <Autoridades />
      <p>
        La única transferencia que hacemos es la entrega de tu solicitud al profesional que elegiste, y la hacemos con tu
        consentimiento. No hacemos otras transferencias que lo requieran; si en el futuro quisiéramos hacerlo, te daremos la opción
        de aceptarlas o no (artículo 35 de la LFPDPPP).
      </p>

      <T id="extranjero" />
      <FueraDeMexico />

      <T id="arco" />
      <DerechosArco
        extra={
          <p>
            Sobre los datos que ya recibió el profesional, ejerce tus derechos directamente con él. Si no sabes cómo contactarlo o
            no te responde, escríbenos y le haremos llegar tu solicitud.
          </p>
        }
      />

      <T id="conservacion" />
      <p>
        Conservamos tus datos solo el tiempo necesario para cada finalidad. Al terminar, los bloqueamos (solo podrán usarse para
        atender responsabilidades legales) y después los borramos (artículo 10 de la LFPDPPP). Una tarea automática diaria borra
        las IP cifradas a los 12 meses y las solicitudes de perfiles dados de baja a los 12 meses de la baja. Los plazos de cada
        actividad están en el <a href="#anexo">anexo</a>.
      </p>
      <p>
        Las copias de seguridad de la base de datos se conservan un periodo adicional limitado, solo para recuperar la información
        ante una falla, y después se sobrescriben.
      </p>

      <T id="seguridad" />
      <Seguridad />

      <T id="cookies" />
      <Cookies />

      <T id="enlaces" />
      <EnlacesExternos extra="y los sitios web de los profesionales del directorio" />

      <T id="cambios" />
      <Cambios />

      <T id="contacto" />
      <Contacto />

      <T id="anexo" />
      <TablaAncha>
        <thead>
          <tr>
            <th>Actividad</th>
            <th>Datos</th>
            <th>Cuánto tiempo</th>
          </tr>
        </thead>
        <tbody>
          {ANEXO.map(([a, d, c]) => (
            <tr key={a}>
              <td>
                <strong>{a}</strong>
              </td>
              <td>{d}</td>
              <td>{c}</td>
            </tr>
          ))}
        </tbody>
      </TablaAncha>

      <T id="glosario" />
      <Glosario />
    </LegalLayout>
  );
}
