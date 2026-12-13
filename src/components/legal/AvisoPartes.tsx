import Link from "next/link";

// Piezas que comparten el Aviso de Privacidad Clientes
// (/privacidad/clientes) y el Aviso de Privacidad Profesionales
// (/privacidad/profesionales). Cada aviso numera sus secciones; aquí solo va
// el contenido. Ley citada: Ley Federal de Protección de Datos Personales en
// Posesión de los Particulares publicada en el DOF el 20 de marzo de 2025.

export const CORREO_PRIVACIDAD = "privacidad@lexyondigital.com.mx";
export const ACTUALIZADO_AVISOS = "13 de diciembre de 2026";

export function CorreoPrivacidad() {
  return <a href={`mailto:${CORREO_PRIVACIDAD}`}>{CORREO_PRIVACIDAD}</a>;
}

// Tablas anchas: en el teléfono se desplazan de lado sin romper la página.
export function TablaAncha({ children }: { children: React.ReactNode }) {
  return (
    <div className="-mx-1 overflow-x-auto px-1">
      <table className="min-w-[600px]">{children}</table>
    </div>
  );
}

export function Responsable({ marca, linea }: { marca?: string; linea?: string }) {
  return (
    <>
      {marca && linea && (
        <p>
          <strong>{marca}</strong> es la línea de LexyonDigital dedicada a {linea}.
        </p>
      )}
      <p>
        El responsable de tus datos personales es <strong>CONSULTINGOLD S.A.S. DE C.V.</strong> (RFC CON260325H62), con
        domicilio en Calle 127 número 624, Fraccionamiento Los Héroes, Mérida, Yucatán, C.P. 97306, México, titular de las
        marcas <strong>LexyonDigital</strong>, <strong>LexyonLegal</strong>, <strong>LexyonContable</strong> y <strong>LexyonSalud</strong> (en este aviso,
        &quot;LexyonDigital&quot; o &quot;nosotros&quot;).
      </p>
      <p>
        Designamos un <strong>Departamento de Datos Personales</strong> que atiende tus solicitudes y dudas sobre privacidad y
        vigila que este aviso se cumpla. Puedes escribirle a <CorreoPrivacidad />.
      </p>
    </>
  );
}

// Proveedores por categoría de servicio, sin nombres de empresas ni de
// herramientas (la ley pide informar las transferencias, no listar a los
// encargados).
export type Proveedor = { categoria: string; que: string };

export const PROVEEDORES_BASE: Proveedor[] = [
  { categoria: "Alojamiento y almacenamiento en la nube", que: "Guardar la información del directorio, las fotografías y las cuentas, operar el inicio de sesión y guardar copias de seguridad cifradas" },
  { categoria: "Servidores y correo electrónico", que: "Hacer funcionar el sitio y la plataforma, y enviar y recibir correos" },
  { categoria: "Seguridad", que: "Verificar que quien llena un formulario es una persona y no un programa automatizado" },
  { categoria: "Mensajería", que: "Enviar y recibir los mensajes de WhatsApp, cuando nos escribes por ese medio" },
  { categoria: "Inteligencia artificial", que: "Generar las respuestas del asistente que contesta los mensajes que nos envías" },
  { categoria: "Medición y publicidad", que: "Medir el uso del sitio y la eficacia de nuestros anuncios, solo si aceptas las cookies" },
];

export function TablaProveedores({ extra = [] }: { extra?: Proveedor[] }) {
  return (
    <TablaAncha>
      <thead>
        <tr>
          <th>Tipo de servicio</th>
          <th>Para qué lo usamos</th>
        </tr>
      </thead>
      <tbody>
        {[...PROVEEDORES_BASE, ...extra].map((p) => (
          <tr key={p.categoria}>
            <td>
              <strong>{p.categoria}</strong>
            </td>
            <td>{p.que}</td>
          </tr>
        ))}
      </tbody>
    </TablaAncha>
  );
}

export function Proveedores({ extra = [] }: { extra?: Proveedor[] }) {
  return (
    <>
      <p>
        Para operar contratamos <strong>proveedores de servicios de terceros</strong> que tratan datos solo por nuestra cuenta y
        según nuestras instrucciones (encargados). No pueden usarlos para fines propios y los obligamos por contrato a guardar
        confidencialidad y protegerlos. Entregarles datos no es una transferencia en términos de la ley (artículo 2, fracción XX,
        de la LFPDPPP). Estos son los tipos de servicio que contratamos:
      </p>
      <TablaProveedores extra={extra} />
    </>
  );
}

export function Autoridades() {
  return (
    <p>
      También podemos entregar datos a autoridades, jueces o tribunales cuando una ley nos obligue o lo ordene una autoridad
      competente, y cuando sea necesario para reconocer, ejercer o defender un derecho en un proceso, en los casos que el
      artículo 36 de la LFPDPPP permite sin tu consentimiento. Fuera de lo descrito en este aviso{" "}
      <strong>no vendemos, rentamos ni compartimos tus datos</strong>.
    </p>
  );
}

export function FueraDeMexico() {
  return (
    <p>
      Varios de nuestros proveedores guardan o procesan la información fuera de México, principalmente en Estados Unidos.
      Lo hacen como encargados, con las mismas obligaciones de confidencialidad y seguridad que tenemos nosotros, y solo para
      prestarnos el servicio contratado. Si en el futuro necesitáramos transferir tus datos a un tercero fuera de México para un
      fin distinto, te lo informaremos y, cuando la ley lo pida, te pediremos tu consentimiento.
    </p>
  );
}

export function DerechosArco({ extra }: { extra?: React.ReactNode }) {
  return (
    <>
      <p>
        Tienes derecho a <strong>conocer</strong> qué datos tuyos tenemos y cómo los usamos (acceso), a pedir que los
        corrijamos si están mal o incompletos (rectificación), a que los eliminemos cuando ya no sean necesarios (cancelación) y
        a negarte a que los usemos para fines concretos (oposición). Son los derechos ARCO. También puedes{" "}
        <strong>revocar tu consentimiento</strong> en cualquier momento (artículo 7 de la LFPDPPP) y pedirnos que limitemos el
        uso de tus datos, por ejemplo para no recibir comunicaciones promocionales.
      </p>
      <h3>Cómo presentar tu solicitud</h3>
      <p>
        Escribe a <CorreoPrivacidad /> con el asunto &quot;Derechos ARCO&quot; e incluye:
      </p>
      <ol>
        <li>Tu nombre y un correo o teléfono para darte respuesta.</li>
        <li>
          Una copia de tu identificación oficial o, si actúas por otra persona, la de su representante y el documento que acredite
          la representación.
        </li>
        <li>Qué derecho quieres ejercer y sobre qué datos (por ejemplo: &quot;borren la solicitud que envié el 3 de marzo&quot;).</li>
        <li>Si pides una corrección, el dato correcto y, si aplica, el documento que lo respalde.</li>
        <li>Cualquier otro dato que nos ayude a encontrar tu información.</li>
      </ol>
      <p>
        Si falta algo, te lo pediremos y el plazo empezará a correr cuando lo recibamos. Te responderemos en un máximo de{" "}
        <strong>20 días hábiles</strong> y, si procede, haremos efectiva tu solicitud dentro de los <strong>15 días hábiles</strong>{" "}
        siguientes a la respuesta. Cuando el caso lo justifique, podremos ampliar cada plazo una sola vez por un periodo igual y
        te lo avisaremos (artículo 31 de la LFPDPPP). El trámite es gratuito; solo podrían cobrarse los costos de envío o de
        reproducción de copias, si los hubiera.
      </p>
      <p>
        Podemos negarnos a una solicitud solo en los casos que prevé la ley, por ejemplo si no se acredita la identidad o si una
        obligación legal nos exige conservar el dato; en ese caso te diremos el motivo. Al revocar tu consentimiento o cancelar
        datos necesarios para el servicio, es posible que ya no podamos prestártelo.
      </p>
      {extra}
      <p>
        Si no recibes respuesta o no estás de acuerdo con ella, puedes acudir a la{" "}
        <strong>Secretaría Anticorrupción y Buen Gobierno</strong>, autoridad en materia de protección de datos personales,
        dentro de los 15 días siguientes a la respuesta (artículo 40 de la LFPDPPP).
      </p>
    </>
  );
}

export function Seguridad() {
  return (
    <>
      <p>Aplicamos medidas administrativas, técnicas y físicas para proteger tus datos contra daño, pérdida, alteración, destrucción o uso, acceso o tratamiento no autorizado. Entre ellas:</p>
      <ul>
        <li>Conexiones cifradas (HTTPS) en todo el sitio y la plataforma.</li>
        <li>
          Reglas en la base de datos que solo dejan leer al público las columnas del perfil que son públicas; el resto (teléfono,
          correo, cédula, solicitudes) solo lo lee el servidor.
        </li>
        <li>Separación por cuenta: cada profesional y cada negocio solo ven su propia información.</li>
        <li>Las direcciones IP se guardan cifradas con una función irreversible (no la dirección original) y se borran a los 12 meses.</li>
        <li>Las fotografías se guardan en una dirección imposible de adivinar y sin los datos ocultos del archivo (como la ubicación).</li>
        <li>Cifrado AES-256-GCM de las credenciales de servicios externos y verificación en dos pasos para el acceso administrativo.</li>
        <li>Acceso del personal limitado a quien lo necesita para su trabajo, con obligación de confidencialidad.</li>
      </ul>
      <p>
        Ningún sistema es infalible. Si ocurre una vulneración de seguridad que afecte de forma significativa tus derechos, te lo
        informaremos sin demora para que puedas tomar medidas, como lo exige la ley.
      </p>
    </>
  );
}

export function EnlacesExternos({ sitios }: { sitios: string }) {
  return (
    <p>
      Nuestras páginas tienen enlaces a sitios que no controlamos, como {sitios}. Al abrirlos sales de LexyonDigital y aplica el
      aviso de privacidad de cada sitio; te recomendamos leerlo.
    </p>
  );
}

export function Cookies() {
  return (
    <p>
      Usamos cookies técnicas necesarias para que el sitio y el inicio de sesión funcionen. Las cookies de medición y publicidad
      de terceros <strong>solo se activan si pulsas &quot;Aceptar&quot;</strong> en el aviso de cookies;
      tu decisión se recuerda 12 meses y puedes cambiarla cuando quieras desde &quot;Preferencias de cookies&quot;, al pie de cada página.
      El detalle de cada cookie y su duración está en la <Link href="/cookies">Política de Cookies</Link>.
    </p>
  );
}

export function Cambios() {
  return (
    <p>
      Podemos actualizar este aviso por cambios en la ley, en nuestros servicios o en la forma en que tratamos los datos. La
      versión vigente siempre estará en esta página, con su fecha de última actualización. Si un cambio afecta las finalidades
      para las que nos diste tu consentimiento, te lo informaremos por correo o con un aviso visible en el sitio antes de
      aplicarlo y, cuando la ley lo pida, te pediremos de nuevo tu consentimiento.
    </p>
  );
}

export function Contacto() {
  return (
    <p>
      Para cualquier duda sobre este aviso o sobre el uso de tus datos, escribe al Departamento de Datos Personales a{" "}
      <CorreoPrivacidad /> o por correo postal a Calle 127 número 624, Fraccionamiento Los Héroes, Mérida, Yucatán, C.P. 97306.
    </p>
  );
}

const GLOSARIO: [string, string][] = [
  ["Datos personales", "Cualquier información que te identifica o puede identificarte, como tu nombre, teléfono, correo o fotografía."],
  ["Datos personales sensibles", "Los que tocan lo más íntimo de tu vida o cuyo mal uso puede discriminarte: salud, origen étnico, creencias religiosas, opiniones políticas, preferencia sexual, entre otros."],
  ["Titular", "La persona a la que pertenecen los datos personales."],
  ["Responsable", "Quien decide sobre el tratamiento de los datos. En este aviso, LexyonDigital."],
  ["Encargado", "Quien trata datos por cuenta del responsable y siguiendo sus instrucciones, como nuestros proveedores de servidores."],
  ["Tratamiento", "Cualquier operación con datos personales: obtenerlos, usarlos, guardarlos, compartirlos o borrarlos."],
  ["Transferencia", "Entregar datos a alguien distinto del responsable y de sus encargados."],
  ["Fuente de acceso público", "Base de datos que, por disposición de una ley, cualquier persona puede consultar, como el Registro Nacional de Profesionistas."],
  ["Disociación", "Procedimiento por el que los datos ya no pueden asociarse a una persona, como una estadística sin nombres."],
  ["Derechos ARCO", "Acceso, Rectificación, Cancelación y Oposición."],
  ["Días hábiles", "Los días en que se puede hacer el trámite; no cuentan sábados, domingos ni días festivos."],
  ["LFPDPPP", "Ley Federal de Protección de Datos Personales en Posesión de los Particulares, publicada en el Diario Oficial de la Federación el 20 de marzo de 2025."],
];

export function Glosario() {
  return (
    <TablaAncha>
      <thead>
        <tr>
          <th>Término</th>
          <th>Qué significa en este aviso</th>
        </tr>
      </thead>
      <tbody>
        {GLOSARIO.map(([t, d]) => (
          <tr key={t}>
            <td>
              <strong>{t}</strong>
            </td>
            <td>{d}</td>
          </tr>
        ))}
      </tbody>
    </TablaAncha>
  );
}

// Índice al inicio de cada aviso, con enlaces a las secciones.
export function Indice({ secciones }: { secciones: { id: string; titulo: string }[] }) {
  return (
    <nav aria-label="Contenido" className="mt-6 rounded-xl border border-[var(--color-borde)] p-5">
      <p style={{ marginTop: 0 }}>
        <strong>Contenido</strong>
      </p>
      <ol>
        {secciones.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`}>{s.titulo}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
