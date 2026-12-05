import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/LegalLayout";
import { metadataPagina } from "@/lib/metadata-pagina";
import { CONFIG_DIRECTORIO, type TipoDirectorio } from "@/lib/directorio";
import { SUBMARCAS } from "@/lib/submarcas";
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

// Aviso de privacidad profesionales de cada sub-marca:
// /abogados/privacidad/profesionales y /contadores/privacidad/profesionales.

export function metadataAvisoProfesionales(tipo: TipoDirectorio): Metadata {
  const c = CONFIG_DIRECTORIO[tipo];
  return metadataPagina({
    titulo: `Aviso de privacidad profesionales — ${c.marca}`,
    descripcion: `Cómo trata ${c.marca} los datos de los ${c.plural} de su directorio: perfil público, cédula, fotografía, solicitudes de clientes y derechos ARCO.`,
    ruta: `${c.ruta}/privacidad/profesionales`,
  });
}

const SECCIONES = [
  { id: "responsable", titulo: "Quién es el responsable" },
  { id: "encargados", titulo: "Cuándo tratamos datos por tu cuenta" },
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

export function AvisoProfesionales({ tipo }: { tipo: TipoDirectorio }) {
  const c = CONFIG_DIRECTORIO[tipo];
  const s = SUBMARCAS[tipo];
  const e = ENFOQUE[tipo];

  const anexo: [string, string, string, string][] = [
    [
      "Registro en el directorio",
      "Nombre, título, despacho, número de cédula, estado, ciudad, especialidades, modalidad, años de experiencia, descripción, sitio web, teléfono, correo y contraseña (cifrada)",
      "Tú",
      "Mientras tu perfil esté activo. Al darte de baja se retira del público de inmediato y lo conservamos bloqueado 5 años para atender aclaraciones o reclamaciones; después se borra",
    ],
    ["Verificación de cédula", "Nombre y número de cédula; resultado de la consulta", "Tú y el Registro Nacional de Profesionistas", "Igual que el perfil"],
    ["Fotografía", "Imagen de tu rostro y fecha de tu autorización", "Tú", "Hasta que la quites o te des de baja; se borra en ese momento"],
    [
      "Solicitudes de clientes",
      "Nombre, teléfono, correo y mensaje del cliente; perfil al que escribió",
      "El cliente",
      "Mientras exista tu perfil y hasta 12 meses después de tu baja",
    ],
    ["Seguridad de formularios", "Dirección IP cifrada; verificación anti-robots", "Automática", "IP cifrada: 12 meses"],
    [
      "Cuenta y panel",
      "Correo, contraseña (cifrada), registros de acceso, contactos de tu CRM",
      "Tú",
      "Mientras tu cuenta esté activa; los datos de una cuenta cancelada se eliminan a los 30 días",
    ],
    [
      "Planes de pago y facturación",
      "Datos fiscales (RFC, razón social, régimen, código postal), plan, pagos; la tarjeta la procesa Stripe",
      "Tú",
      "5 años, por obligación fiscal (Código Fiscal de la Federación)",
    ],
    ["Atención y soporte", "Mensajes de correo o WhatsApp y su contenido", "Tú", "Mientras sea necesario para atender tu caso y dar seguimiento"],
    [
      "Prospección",
      "Nombre, profesión, despacho, ciudad y datos de contacto del despacho",
      "Fuentes públicas",
      "2 años desde el último contacto, o antes si nos pides no contactarte (solo conservamos lo mínimo para no volver a hacerlo)",
    ],
    ["Medición del sitio", "Identificadores de cookies, páginas vistas", "Automática, solo con consentimiento", "Según la Política de Cookies (hasta 2 años)"],
  ];

  return (
    <LegalLayout titulo="Aviso de privacidad profesionales" actualizado={ACTUALIZADO_AVISOS} volver={{ href: c.ruta, texto: `Volver a ${c.marca}` }}>
      <p>
        Este aviso es para los <strong>{c.plural}</strong> que se registran en el directorio de <Link href={c.ruta}>{c.marca}</Link>,
        para quienes usan la plataforma LexyonDigital como {c.plural} del directorio y para quienes podríamos invitar a registrarse. Te
        explica qué datos tratamos, para qué, con quién los compartimos, cuánto tiempo los guardamos y cómo ejercer tus derechos,
        conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP).
      </p>
      <p>
        Si buscas un {c.singular}, consulta el <Link href={`${c.ruta}/privacidad/clientes`}>Aviso de privacidad clientes</Link>. Para los
        demás servicios de la plataforma (agente de WhatsApp, telefonía, campañas), consulta el{" "}
        <Link href="/privacidad">Aviso de Privacidad</Link> general de LexyonDigital.
      </p>

      <Indice secciones={SECCIONES} />

      <T id="responsable" />
      <Responsable marca={c.marca} linea={e.linea} />

      <T id="encargados" />
      <p>
        Con tu cuenta puedes usar el CRM y otras herramientas de la plataforma para atender a tus propios clientes. Los datos de esos
        clientes son tuyos: <strong>tú eres el responsable</strong> de ellos y LexyonDigital actúa como <strong>encargado</strong>, es
        decir, los guarda y procesa solo para darte el servicio y siguiendo tus instrucciones.
      </p>
      <p>
        Como responsable, te corresponde tener tu propio aviso de privacidad, contar con el consentimiento de tus clientes cuando la ley
        lo pida y atender sus solicitudes de derechos ARCO. Si uno de tus clientes nos escribe sobre esos datos, le haremos llegar su
        solicitud a ti. Lo mismo aplica a los datos que un cliente te envía desde el directorio: en cuanto llegan a ti, también eres
        responsable de ellos (sección {n("usos")}.4).
      </p>
      <p>{e.datosDeClientes}</p>

      <T id="obtencion" />
      <h3>Directamente de ti</h3>
      <ul>
        <li>Cuando llenas el formulario de registro del directorio de {c.plural}.</li>
        <li>Cuando editas tu perfil, subes tu fotografía o cambias tus datos desde el panel.</li>
        <li>Cuando contratas un plan o solicitas una factura.</li>
        <li>Cuando nos escribes por correo, WhatsApp o teléfono.</li>
      </ul>
      <h3>De fuentes de acceso público</h3>
      <p>
        Para verificar tu cédula consultamos el <strong>Registro Nacional de Profesionistas</strong> de la Secretaría de Educación
        Pública. Es una fuente de acceso público en términos de la ley, por lo que esa consulta no requiere tu consentimiento (artículo
        9, fracción II, de la LFPDPPP).
      </p>
      <h3>Para invitarte a registrarte (prospección)</h3>
      <p>
        Si todavía no estás en el directorio, podemos obtener tu nombre, profesión, despacho, ciudad y los datos de contacto que tú o tu
        despacho publican (por ejemplo, {e.prospeccion}) para invitarte a registrarte. En ese primer contacto te diremos de dónde
        obtuvimos tus datos y te daremos a conocer este aviso (artículo 17 de la LFPDPPP). Si nos dices que no te interesa, no volveremos
        a contactarte.
      </p>
      <p>
        <strong>Nunca creamos ni publicamos un perfil con datos de prospección.</strong> Solo aparece en el directorio quien se registra
        por sí mismo y es aprobado.
      </p>
      <h3>De forma automática</h3>
      <ul>
        <li>La dirección IP desde la que te registras, que guardamos cifrada (no la dirección original) para prevenir registros falsos.</li>
        <li>La verificación anti-robots de Cloudflare Turnstile en los formularios.</li>
        <li>Registros de acceso al panel (fecha, hora, navegador) por seguridad.</li>
        <li>Cookies de medición de Google, solo si las aceptas (sección {n("cookies")}).</li>
      </ul>

      <T id="usos" />
      <p>
        Las finalidades de esta sección son <strong>primarias</strong>: las necesitamos para darte el servicio que pides. Las
        secundarias se explican en la sección {n("secundarias")}.
      </p>

      <h3>{n("usos")}.1 Registro y perfil público</h3>
      <p>
        Con los datos de tu registro creamos tu perfil en el directorio de {c.marca} y, una vez revisado, lo publicamos para que los
        clientes te encuentren. Lo que se muestra y lo que no:
      </p>
      <TablaAncha>
        <thead>
          <tr>
            <th>Se publica</th>
            <th>No se publica</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              Nombre, título, despacho, ciudad y estado, especialidades, modalidad de atención, años de experiencia, descripción, sitio
              web, la etiqueta &quot;Cédula verificada&quot; y, si la autorizas, tu fotografía
            </td>
            <td>Número de cédula, teléfono, correo, dirección IP y contraseña</td>
          </tr>
        </tbody>
      </TablaAncha>
      <p>
        Tu perfil es una página pública: puede aparecer en buscadores como Google y cualquier persona puede verla o compartirla. Cuando
        lo actualizas o te das de baja, el cambio se refleja en nuestro sitio de inmediato, pero no controlamos las copias que guarden
        los buscadores u otros sitios. No escribas en tu descripción datos de tus clientes ni datos tuyos que no quieras hacer públicos.
      </p>
      <p>
        <strong>Base:</strong> tu consentimiento, que nos das al registrarte y aceptar este aviso, y la relación que se crea con el
        registro.
      </p>

      <h3>{n("usos")}.2 Verificación de la cédula profesional</h3>
      <p>
        Antes de publicar tu perfil comparamos tu nombre y número de cédula con el Registro Nacional de Profesionistas. Si coinciden, tu
        perfil muestra &quot;Cédula verificada&quot;. El número de cédula solo se usa para esta verificación y no se muestra. Si no podemos
        verificarla, podemos pedirte aclaraciones o no publicar el perfil.
      </p>

      <h3>{n("usos")}.3 Fotografía</h3>
      <p>
        Subir tu foto es <strong>opcional</strong>. Solo la publicamos si marcas la casilla con la que nos autorizas a hacerlo y
        guardamos la fecha de esa autorización. Antes de publicarla, el equipo la revisa. Al guardarla la recortamos en un cuadrado y le
        quitamos los datos ocultos del archivo (como la ubicación GPS y el modelo del teléfono).
      </p>
      <p>
        Puedes cambiarla o quitarla cuando quieras desde tu panel; al quitarla o darte de baja, la borramos de nuestros servidores. La
        fotografía de una persona no es por sí misma un dato sensible, pero te pedimos que muestre solo tu rostro y no incluya a otras
        personas ni información sobre tu salud, religión u otros aspectos íntimos.
      </p>

      <h3>{n("usos")}.4 Solicitudes de clientes</h3>
      <p>
        Cuando un cliente te escribe desde tu perfil, te enviamos su nombre, teléfono, correo (si lo dio) y su mensaje por correo y como
        notificación en tu panel, y lo agregamos como contacto en tu CRM dentro del límite de tu plan. El cliente nos autoriza a
        compartirte esos datos para que lo contactes.
      </p>
      <p>
        Al recibirlos <strong>te conviertes en responsable</strong> de esos datos: úsalos solo para atender la solicitud y la relación
        profesional que resulte, cuídalos conforme a la ley y al {e.secreto}. No los uses para enviar publicidad sin el consentimiento
        del cliente.
      </p>
      <p>También guardamos una copia para dar seguimiento a la solicitud, por ejemplo, para atender una queja del cliente.</p>

      <h3>{n("usos")}.5 Cuenta en la plataforma</h3>
      <p>
        Al registrarte creamos tu cuenta en la plataforma LexyonDigital con el plan Directorio (gratis), que incluye un panel con CRM
        de hasta 50 contactos y 7 días de prueba de la plataforma completa. Usamos tu correo y contraseña para que inicies sesión, y los
        registros de acceso para proteger tu cuenta.
      </p>

      <h3>{n("usos")}.6 Planes de pago y facturación</h3>
      <p>
        Si contratas un plan de pago, usamos tus datos fiscales para emitir tu CFDI y llevar nuestra contabilidad. Los pagos con tarjeta
        los procesa <strong>Stripe</strong>: nosotros no vemos ni guardamos el número completo de tu tarjeta. Como los datos financieros
        y patrimoniales requieren tu consentimiento expreso (artículo 7 de la LFPDPPP), te lo pediremos al contratar.
      </p>

      <h3>{n("usos")}.7 Comunicaciones del servicio</h3>
      <p>
        Te escribimos por correo, WhatsApp o notificación en el panel para cosas necesarias del servicio: aviso de nuevas solicitudes,
        resultado de la revisión de tu perfil, cédula o foto, cambios en el servicio o en este aviso, y temas de seguridad de tu cuenta.
        Estas comunicaciones no son publicitarias y forman parte del servicio mientras tengas perfil.
      </p>

      <h3>{n("usos")}.8 Atención y soporte</h3>
      <p>
        Usamos lo que nos cuentas por correo, WhatsApp o teléfono para resolver tus dudas y problemas. Si nos escribes por WhatsApp, un
        asistente con inteligencia artificial puede contestar primero; una persona del equipo revisa los casos que lo necesitan.
      </p>

      <h3>{n("usos")}.9 Seguridad y prevención de abuso</h3>
      <p>
        Usamos la IP cifrada, la verificación anti-robots y los registros de acceso para detectar registros falsos, que alguien se haga
        pasar por un {c.singular} y otros abusos, y para cumplir las reglas del directorio.
      </p>

      <h3>{n("usos")}.10 Orden del directorio</h3>
      <p>
        Los perfiles se muestran primero los destacados y después por fecha de publicación. No usamos tus datos para crear perfiles de
        comportamiento ni tomamos decisiones automatizadas sobre ti.
      </p>

      <h3>{n("usos")}.11 Estadísticas</h3>
      <p>
        Podemos elaborar estadísticas del directorio (por ejemplo, {e.estadistica}) con datos disociados, que ya no te identifican
        (artículo 9, fracción III, de la LFPDPPP).
      </p>

      <h3>{n("usos")}.12 Datos sensibles</h3>
      <p>
        <strong>No te pedimos datos sensibles</strong> (salud, religión, opiniones políticas, preferencia sexual, origen étnico, entre
        otros). Te pedimos no incluirlos en tu perfil. Si alguna vez fueran necesarios, te pediríamos tu consentimiento expreso y por
        escrito (artículo 8 de la LFPDPPP).
      </p>

      <T id="secundarias" />
      <p>Estas finalidades no son necesarias para el servicio, pero nos ayudan a mejorarlo y a darlo a conocer:</p>
      <ul>
        <li>Enviarte novedades, contenido profesional, invitaciones y promociones de {c.marca} y LexyonDigital.</li>
        <li>Pedirte tu opinión en encuestas sobre el servicio.</li>
        <li>
          Medir el uso del sitio y la eficacia de nuestros anuncios con Google Analytics 4 y Google Ads (solo si el visitante acepta las
          cookies). Como el título de tu página de perfil incluye tu nombre, Google puede recibir ese título junto con la visita.
        </li>
        <li>Invitar a registrarse a {c.plural} que aún no están en el directorio (prospección, sección {n("obtencion")}).</li>
      </ul>
      <p>
        Puedes negarte en cualquier momento, sin que eso afecte tu perfil ni tu cuenta: escribe a <CorreoPrivacidad /> con el asunto
        &quot;Finalidades secundarias&quot;, usa el enlace para dejar de recibir correos que viene en cada mensaje promocional, o pídelo
        por WhatsApp. Para las cookies, usa &quot;Preferencias de cookies&quot; al pie de cada página. Si te contactamos por prospección y
        no quieres saber más, basta con que nos lo digas.
      </p>

      <T id="compartimos" />
      <h3>El público</h3>
      <p>Los datos de tu perfil público que se indican en la sección {n("usos")}.1, una vez aprobado.</p>
      <h3>Proveedores</h3>
      <Proveedores extra={[{ nombre: "Stripe, Inc.", que: "Procesamiento de pagos con tarjeta, si contratas un plan de pago", donde: "Estados Unidos" }]} />
      <h3>Autoridades</h3>
      <Autoridades />
      <p>
        <strong>No hacemos transferencias que requieran tu consentimiento.</strong> Si en el futuro quisiéramos hacerlo, te lo
        informaremos y te daremos la opción de aceptarlas o no (artículo 35 de la LFPDPPP).
      </p>

      <T id="extranjero" />
      <FueraDeMexico />

      <T id="arco" />
      <DerechosArco
        extra={
          <p>
            Muchos cambios no necesitan solicitud: puedes corregir tu perfil y quitar tu fotografía tú mismo desde el panel, en
            cualquier momento. Para <strong>darte de baja del directorio</strong>, escribe a <CorreoPrivacidad /> o a{" "}
            <a href={`mailto:${s.correo}`}>{s.correo}</a>: retiramos tu perfil del público de inmediato y borramos tu fotografía.
          </p>
        }
      />

      <T id="conservacion" />
      <p>
        Conservamos tus datos solo el tiempo necesario para cada finalidad y lo que nos exigen las leyes. Al terminar, los bloqueamos
        (solo podrán usarse para atender responsabilidades legales) y después los borramos (artículo 10 de la LFPDPPP). Una tarea
        automática diaria borra las IP cifradas a los 12 meses, las solicitudes de perfiles dados de baja a los 12 meses y esos perfiles
        a los 5 años. Los plazos de cada actividad están en el <a href="#anexo">anexo</a>.
      </p>
      <p>
        Las copias de seguridad de la base de datos se conservan un periodo adicional limitado, solo para recuperar la información ante
        una falla, y después se sobrescriben.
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
            <th>De dónde vienen</th>
            <th>Cuánto tiempo</th>
          </tr>
        </thead>
        <tbody>
          {anexo.map(([a, d, o, t]) => (
            <tr key={a}>
              <td>
                <strong>{a}</strong>
              </td>
              <td>{d}</td>
              <td>{o}</td>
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
