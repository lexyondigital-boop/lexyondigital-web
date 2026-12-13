import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/LegalLayout";
import { metadataPagina } from "@/lib/metadata-pagina";
import { CONFIG_DIRECTORIO, type TipoDirectorio } from "@/lib/directorio";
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
import { ENFOQUE } from "@/components/legal/enfoque";

// Aviso de privacidad clientes de cada sub-marca:
// /abogados, /contadores y /salud /privacidad/clientes.

export function metadataAvisoClientes(tipo: TipoDirectorio): Metadata {
  const c = CONFIG_DIRECTORIO[tipo];
  return metadataPagina({
    titulo: `Aviso de privacidad clientes — ${c.marca}`,
    descripcion: `Cómo trata ${c.marca} los datos de quienes buscan ${c.singular}: solicitudes y reseñas a ${c.plural} del directorio, WhatsApp, cookies y derechos ARCO.`,
    ruta: `${c.ruta}/privacidad/clientes`,
  });
}

const SECCIONES = [
  { id: "responsable", titulo: "Quién es el responsable" },
  { id: "papeles", titulo: "Nosotros y el profesional que eliges" },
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

export function AvisoClientes({ tipo }: { tipo: TipoDirectorio }) {
  const c = CONFIG_DIRECTORIO[tipo];
  const e = ENFOQUE[tipo];

  const anexo: [string, string, string][] = [
    [`Buscar ${c.singular}`, "Ninguno (los filtros de estado y especialidad no se asocian a ti)", "No guardamos datos tuyos"],
    [
      `Solicitud a un ${c.singular}`,
      "Nombre, teléfono, correo (opcional), mensaje y perfil al que escribiste",
      `Mientras exista el perfil del ${c.singular} y hasta 12 meses después de que se dé de baja. La copia que recibe el ${c.singular} la conserva él, conforme a su propio aviso`,
    ],
    [
      "Seguimiento de tu solicitud",
      `Los mismos datos, como contacto en el CRM de LexyonDigital (línea ${c.marca})`,
      "Mientras sea necesario para dar seguimiento a tu solicitud o hasta que nos pidas borrarlos",
    ],
    [
      `Reseña de un ${c.singular}`,
      "Nombre, apellido, teléfono, correo, calificación, comentario (opcional) y perfil que calificaste",
      "Publicada: mientras siga publicada y exista el perfil. Rechazada: se borra a los 90 días. Puedes pedir que la borremos antes",
    ],
    ["Conversaciones con nosotros", "Número de WhatsApp, nombre de perfil, correo y mensajes", "Mientras sea necesario para atenderte o hasta que nos pidas borrarlas"],
    ["Seguridad de formularios", "Dirección IP cifrada; verificación anti-robots", "IP cifrada: 12 meses"],
    ["Preferencia de cookies", "Si aceptaste o rechazaste (en tu navegador)", "12 meses"],
    ["Medición del sitio", "Identificadores de cookies, páginas vistas", "Solo con tu consentimiento; según la Política de Cookies (hasta 2 años)"],
  ];

  return (
    <LegalLayout titulo="Aviso de privacidad clientes" actualizado={ACTUALIZADO_AVISOS} volver={{ href: c.ruta, texto: `Volver a ${c.marca}` }}>
      <p>
        Este aviso es para las personas que <strong>buscan un {c.singular}</strong> en <Link href={c.ruta}>{c.marca}</Link>: quienes
        visitan el directorio de {c.plural}, envían una solicitud a un {c.singular}, califican a un {c.singular} o nos escriben por
        WhatsApp o correo. Te explica qué
        datos tratamos, para qué, con quién los compartimos, cuánto tiempo los guardamos y cómo ejercer tus derechos, conforme a la
        Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP).
      </p>
      <p>
        Si eres {c.singular}, consulta el <Link href={`${c.ruta}/privacidad/profesionales`}>Aviso de privacidad profesionales</Link>.
      </p>

      <Indice secciones={SECCIONES} />

      <T id="responsable" />
      <Responsable marca={c.marca} linea={e.linea} />

      <T id="papeles" />
      <p>
        {c.marca} opera el directorio y te conecta con el {c.singular} que eliges. <strong>No prestamos {e.servicios}</strong>: la
        asesoría, los honorarios y el pago los acuerdas directamente con el {c.singular}.
      </p>
      <ul>
        <li>
          <strong>LexyonDigital es responsable</strong> de los datos que nos das en {c.marca} o por nuestros canales, y de la copia
          que guardamos de tu solicitud.
        </li>
        <li>
          <strong>El {c.singular} que eliges es responsable</strong> de los datos que le hacemos llegar desde que los recibe, y de todo
          lo que le compartas después al atenderte. Debe tratarlos conforme a la ley, a su propio aviso de privacidad y al {e.secreto}.
        </li>
        <li>
          Si el {c.singular} usa la plataforma LexyonDigital para guardar a sus clientes, nosotros solo almacenamos esos datos por su
          cuenta (somos su encargado) y no los usamos para nada más.
        </li>
      </ul>

      <T id="obtencion" />
      <h3>Directamente de ti</h3>
      <ul>
        <li>
          Cuando envías una solicitud a un {c.singular} desde su perfil: tu nombre, teléfono, correo (opcional) y el mensaje que
          escribes.
        </li>
        <li>
          Cuando calificas a un {c.singular}: tu nombre, apellido, teléfono, correo, la calificación (de 1 a 5 estrellas) y el comentario
          que escribes, si escribes uno.
        </li>
        <li>Cuando nos escribes por WhatsApp: tu número, tu nombre de perfil y tus mensajes.</li>
        <li>Cuando nos escribes por correo: tu correo, tu nombre y lo que nos cuentas.</li>
      </ul>
      <h3>De forma automática</h3>
      <ul>
        <li>La dirección IP desde la que envías la solicitud, que guardamos cifrada (no la dirección original) para prevenir abusos.</li>
        <li>La verificación anti-robots del formulario.</li>
        <li>Cookies de medición, solo si las aceptas (sección {n("cookies")}).</li>
      </ul>
      <p>No obtenemos datos tuyos de otras fuentes. Para buscar {c.singular} no necesitas cuenta ni darnos ningún dato.</p>

      <T id="usos" />
      <p>
        Las finalidades de esta sección son <strong>primarias</strong>: las necesitamos para atender lo que nos pides. Las
        secundarias se explican en la sección {n("secundarias")}.
      </p>

      <h3>
        {n("usos")}.1 Hacer llegar tu solicitud al {c.singular}
      </h3>
      <p>
        Cuando envías una solicitud, le hacemos llegar tu nombre, teléfono, correo (si lo diste) y tu mensaje{" "}
        <strong>solo al {c.singular} que elegiste</strong>, por correo y como notificación en su panel, y lo agregamos como contacto en
        su CRM para que te llame o te escriba. Lo hacemos con tu consentimiento, que nos das al marcar la casilla del formulario.
      </p>

      <h3>{n("usos")}.2 Dar seguimiento a tu solicitud</h3>
      <p>
        Guardamos tu solicitud y la registramos como contacto en el CRM de LexyonDigital, en la línea de {c.marca}, para saber si el{" "}
        {c.singular} te atendió, ayudarte si no lo hizo y atender cualquier queja o aclaración sobre el directorio.
      </p>

      <h3>{n("usos")}.3 Atenderte por WhatsApp o correo</h3>
      <p>
        Usamos lo que nos escribes para responder tus dudas y orientarte hacia un {c.singular} del directorio. En WhatsApp, un asistente
        con inteligencia artificial puede contestar primero; para generar la respuesta, el contenido de la conversación se procesa con
        un proveedor de inteligencia artificial (sección {n("compartimos")}). Una persona del equipo revisa los casos que lo necesitan. El asistente{" "}
        <strong>no da {e.asesoria}</strong>: para eso te conecta con un {c.singular}.
      </p>

      <h3>{n("usos")}.4 Seguridad y prevención de abuso</h3>
      <p>
        Usamos la IP cifrada y la verificación anti-robots para detectar envíos automáticos, spam o solicitudes falsas y proteger a los{" "}
        {c.plural} del directorio.
      </p>

      <h3 id="resenas" className="scroll-mt-24">
        {n("usos")}.5 Publicar tu reseña
      </h3>
      <p>
        Cuando calificas a un {c.singular}, usamos tu nombre, apellido, teléfono y correo <strong>solo para validar tu reseña</strong>:
        confirmar que la escribió una persona real, evitar reseñas falsas o repetidas (una por correo para cada {c.singular}) y, si hace
        falta, contactarte para aclarar algo de lo que escribiste. El equipo de {c.marca} revisa cada reseña antes de publicarla y puede
        no publicarla o retirarla si no cumple las reglas de los Términos.
      </p>
      <ul>
        <li>
          En el perfil público y en el panel del {c.singular} <strong>solo se muestra tu nombre</strong> (sin apellido), tu calificación,
          tu comentario y el mes en que se publicó.
        </li>
        <li>
          <strong>No le compartimos al {c.singular} tu apellido, teléfono ni correo</strong>, y no los agregamos a ningún CRM ni lista de
          contactos: solo los ve el equipo de LexyonDigital que revisa las reseñas.
        </li>
        <li>
          {e.sensibles
            ? "No escribas en tu comentario diagnósticos, tratamientos ni otros datos de tu salud: si los escribes, no publicamos la reseña."
            : "No escribas en tu comentario detalles de tu asunto ni datos de otras personas: si los escribes, no publicamos la reseña."}
        </li>
        <li>Lo hacemos con tu consentimiento, que nos das al marcar la casilla del formulario de la reseña.</li>
      </ul>

      <h3>{n("usos")}.6 Lo que no hacemos</h3>
      <ul>
        <li>No te enviamos publicidad por haber enviado una solicitud o una reseña.</li>
        <li>No compartimos tu solicitud con {c.plural} distintos del que elegiste.</li>
        <li>No creamos perfiles de comportamiento ni tomamos decisiones automatizadas sobre ti.</li>
        <li>No vendemos tus datos.</li>
      </ul>

      <h3>{n("usos")}.7 Qué no escribir en tu mensaje</h3>
      {e.sensibles ? (
        <p>
          {e.sensibles} En el mensaje basta con contar brevemente qué necesitas; {e.ejemploMensaje}
        </p>
      ) : (
        <p>
          <strong>No te pedimos datos sensibles</strong> (salud, religión, opiniones políticas, preferencia sexual, origen étnico, entre
          otros) ni datos financieros. En el mensaje basta con contar brevemente qué necesitas; {e.ejemploMensaje}
        </p>
      )}
      <p>{e.noEscribir}</p>

      <h3>{n("usos")}.8 Menores de edad</h3>
      <p>
        El directorio está dirigido a personas mayores de 18 años. Si eres menor, pide a tu madre, padre o tutor que haga la solicitud
        por ti.
      </p>

      <T id="secundarias" />
      <p>Estas finalidades no son necesarias para atenderte, pero nos ayudan a mejorar el servicio:</p>
      <ul>
        <li>
          Medir el uso de {c.marca} y la eficacia de nuestros anuncios con herramientas de medición de terceros,{" "}
          <strong>solo si aceptas las cookies</strong>.
        </li>
        <li>Preguntarte, después de tu solicitud, cómo te fue con el {c.singular} o con el directorio (encuestas de satisfacción).</li>
      </ul>
      <p>
        Puedes negarte cuando quieras, sin que eso afecte tu solicitud: escribe a <CorreoPrivacidad /> con el asunto &quot;Finalidades
        secundarias&quot;, o dinos por WhatsApp que no quieres más mensajes. Para las cookies, pulsa &quot;Rechazar&quot; en el aviso
        de cookies o usa &quot;Preferencias de cookies&quot; al pie de cada página.
      </p>

      <T id="compartimos" />
      <h3>El {c.singular} que elegiste</h3>
      <p>Solo él recibe tu solicitud (sección {n("usos")}.1). A partir de ahí, es responsable de tus datos.</p>
      <h3>Público del directorio</h3>
      <p>
        Si calificas a un {c.singular}, cualquier persona que visite su perfil verá tu nombre (sin apellido), tu calificación y tu
        comentario. El {c.singular} ve lo mismo; no recibe tus demás datos (sección {n("usos")}.5).
      </p>
      <h3>Proveedores</h3>
      <Proveedores />
      <h3>Autoridades</h3>
      <Autoridades />
      <p>
        La única transferencia que hacemos es la entrega de tu solicitud al {c.singular} que elegiste, y la hacemos con tu
        consentimiento. No hacemos otras transferencias que lo requieran; si en el futuro quisiéramos hacerlo, te daremos la opción de
        aceptarlas o no (artículo 35 de la LFPDPPP).
      </p>

      <T id="extranjero" />
      <FueraDeMexico />

      <T id="arco" />
      <DerechosArco
        extra={
          <p>
            Sobre los datos que ya recibió el {c.singular}, ejerce tus derechos directamente con él. Si no sabes cómo contactarlo o no
            te responde, escríbenos y le haremos llegar tu solicitud.
          </p>
        }
      />

      <T id="conservacion" />
      <p>
        Conservamos tus datos solo el tiempo necesario para cada finalidad. Al terminar, los bloqueamos (solo podrán usarse para
        atender responsabilidades legales) y después los borramos (artículo 10 de la LFPDPPP). Una tarea automática diaria borra las IP
        cifradas a los 12 meses y las solicitudes de perfiles dados de baja a los 12 meses de la baja. Las reseñas rechazadas se borran
        a los 90 días, y las publicadas se borran junto con el perfil del {c.singular} o cuando nos pidas borrarlas. Los plazos de cada actividad
        están en el <a href="#anexo">anexo</a>.
      </p>
      <p>
        Las copias de seguridad cifradas de la base de datos y de los archivos se conservan hasta 30 días (copias diarias) y hasta
        12 meses (una copia al mes), solo para recuperar la información ante una falla, y después se borran solas.
      </p>

      <T id="seguridad" />
      <Seguridad />

      <T id="cookies" />
      <Cookies />

      <T id="enlaces" />
      <EnlacesExternos sitios={`${e.sitiosExternos} y los sitios web de los ${c.plural} del directorio`} />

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
          {anexo.map(([a, d, t]) => (
            <tr key={a}>
              <td>
                <strong>{a}</strong>
              </td>
              <td>{d}</td>
              <td>{t}</td>
            </tr>
          ))}
        </tbody>
      </TablaAncha>

      <T id="glosario" />
      <Glosario />
    </LegalLayout>
  );
}
