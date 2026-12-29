import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/LegalLayout";
import { metadataPagina } from "@/lib/metadata-pagina";

export const metadata: Metadata = metadataPagina({
  titulo: "Aviso de Privacidad — LexyonDigital",
  descripcion: "Aviso de Privacidad Integral de LexyonDigital conforme a la LFPDPPP.",
  ruta: "/privacidad",
});

export default function PrivacidadPage() {
  return (
    <LegalLayout titulo="Aviso de Privacidad" actualizado="29 de diciembre de 2026">
      <h2>1. Identidad y domicilio del responsable</h2>
      <p>
        <strong>CONSULTINGOLD S.A.S. DE C.V.</strong>, RFC <strong>CON260325H62</strong>, con domicilio en
        Calle 127 número 624, Fraccionamiento Los Héroes, Mérida, Yucatán, C.P. 97306 (en adelante,
        &quot;LexyonDigital&quot;), es responsable del tratamiento de tus datos personales conforme a la Ley
        Federal de Protección de Datos Personales en Posesión de los Particulares publicada en el Diario Oficial de la
        Federación el 20 de marzo de 2025 (LFPDPPP).
      </p>
      <p>
        Nuestro Departamento de Datos Personales atiende tus solicitudes y dudas sobre privacidad en{" "}
        <a href="mailto:privacidad@lexyondigital.com.mx">privacidad@lexyondigital.com.mx</a>.
      </p>
      <p>
        Si buscas a un abogado, contador o profesional de la salud en LexyonLegal, LexyonContable o LexyonSalud, consulta
        el <Link href="/privacidad/clientes">Aviso de privacidad clientes</Link>; si eres profesional del directorio, el{" "}
        <Link href="/privacidad/profesionales">Aviso de privacidad profesionales</Link>. Ahí se detalla ese tratamiento.
      </p>

      <h2>2. Datos personales que recabamos</h2>
      <p>Según cómo interactúes con nosotros, podemos recabar las siguientes categorías de datos:</p>
      <h3>2.1 Si eres contacto de uno de nuestros clientes (atención por WhatsApp, Messenger, Instagram, llamadas o correo)</h3>
      <p>
        Cuando escribes al número de WhatsApp, recibes una llamada o un correo de un negocio que usa
        LexyonDigital para automatizar su atención, podemos recabar: tu nombre o nombre de perfil, número de
        teléfono, correo electrónico, el contenido de tus mensajes de texto, notas o etiquetas que el negocio
        capture sobre ti en su CRM, datos de citas que agendes (fecha, hora, motivo), y, si envías audio o
        imágenes por WhatsApp, ese archivo de audio o imagen (el audio de voz puede considerarse un dato
        sensible). Si el negocio usa nuestro agente de llamadas con inteligencia artificial, también se
        recaba la grabación y transcripción de la llamada.
      </p>
      <p>
        Si escribes por <strong>Messenger</strong> a la Página de Facebook de un negocio, o por{" "}
        <strong>mensaje directo de Instagram</strong> a su cuenta profesional, y ese negocio conectó esa Página o
        cuenta a LexyonDigital, Meta nos entrega: el identificador que Meta te asigna para esa Página o cuenta
        (no es tu número de teléfono ni tu usuario de Facebook), tu nombre y foto de perfil públicos cuando Meta
        lo permite, el contenido de tus mensajes y los archivos que envíes (imágenes, audios, videos o documentos),
        y las publicaciones o historias que compartas o en las que menciones a ese negocio dentro de la
        conversación. No recibimos tu número de teléfono, tu correo ni tu lista de amigos, salvo que tú los
        escribas en la conversación. Las respuestas, ya sea del agente de inteligencia artificial o de una persona
        del equipo del negocio, se envían por medio de Meta desde la misma Página o cuenta a la que escribiste.
        Tratamos estos datos por cuenta del negocio, para atender la conversación y registrarla en su CRM, igual
        que los mensajes de WhatsApp. LexyonDigital no los usa para su propia publicidad ni los vende o comparte con
        terceros fuera de los proveedores de la sección 4.
      </p>
      <p>
        Si <strong>comentas una publicación</strong> de esa Página de Facebook o de esa cuenta de Instagram, y el
        negocio activó la recepción de comentarios, Meta nos entrega tu comentario, tu nombre o usuario público,
        el identificador de tu perfil y la publicación en la que comentaste. El negocio puede contestarte en
        público, ocultar el comentario o enviarte un mensaje privado por Messenger o Instagram (Meta permite uno
        por comentario, dentro de los 7 días siguientes); si lo configuró, ese mensaje se envía en automático
        cuando tu comentario pide información. Si contestas ese mensaje, la conversación sigue como cualquier
        mensaje de Messenger o Instagram. Los comentarios en grupos de Facebook no llegan a LexyonDigital.
      </p>
      <p>
        Si el negocio te envía SMS o te llama desde un número telefónico gestionado en LexyonDigital, recabamos tu
        número de teléfono, el contenido de los SMS que envías y recibes, la fecha, hora y duración de las
        llamadas y, cuando el negocio lo tiene activado, la <strong>grabación de la llamada</strong>. Al inicio de
        cada llamada grabada se reproduce un aviso de grabación; si no deseas que se grabe, puedes colgar y
        solicitar al negocio otro medio de contacto. Si respondes STOP o BAJA a un SMS, dejas de recibir SMS de
        ese número.
      </p>
      <p>
        Este tratamiento lo realizamos <strong>por cuenta e instrucción del negocio con el que tú tienes la
        relación directa</strong> (nuestro cliente), quien es el responsable primario de informarte sobre el
        uso de tus datos conforme a su propio aviso de privacidad. LexyonDigital actúa como encargado del
        tratamiento de esos datos en la infraestructura que opera para dicho negocio.
      </p>
      <p>
        Es responsabilidad de ese negocio haber obtenido tu autorización previa para contactarte por
        WhatsApp antes de agregarte a su plataforma, salvo que tú le hayas escrito primero. Si no diste esa
        autorización, o ya no quieres recibir mensajes suyos, puedes solicitar la baja directamente con ese
        negocio o escribiéndonos a <a href="mailto:privacidad@lexyondigital.com.mx">privacidad@lexyondigital.com.mx</a>, y lo
        haremos valer con el negocio correspondiente.
      </p>
      <h3>2.2 Si eres usuario o administrador de la plataforma LexyonDigital</h3>
      <p>
        Si tu negocio contrata LexyonDigital, recabamos tu nombre, teléfono y correo electrónico (de ti y de
        las personas que registres como usuarios adicionales de tu cuenta), así como registros de acceso
        (dirección IP, navegador y fecha/hora de inicio de sesión) con fines de seguridad. También guardamos la
        constancia de los documentos legales que aceptas (estos Términos y este Aviso al registrarte, el aviso de que el
        análisis de documentos con IA es solo una guía y los términos de la app): qué documento y versión aceptaste, la
        fecha y hora, la dirección IP o el modelo del celular y el navegador.
      </p>
      <h3>2.3 Si tu negocio solicita un número telefónico a través de LexyonDigital</h3>
      <p>
        Para comprar un número telefónico de México a nombre de tu negocio, la regulación de telecomunicaciones
        exige identificar al titular. Para ello recabamos: razón social o nombre, RFC, nombre del representante
        legal, domicilio fiscal, correo y teléfono de contacto, y copia de los documentos que el operador
        solicite (por ejemplo, identificación oficial del representante, comprobante de domicilio, constancia de
        situación fiscal o acta constitutiva). Estos datos y documentos se usan únicamente para tramitar y
        mantener el número ante el operador, se guardan en almacenamiento privado al que solo tiene acceso el
        personal autorizado de LexyonDigital, y se entregan a nuestro proveedor de telefonía (sección 4) para su
        validación regulatoria.
      </p>
      <h3>2.4 Si visitas este sitio o llenas el formulario de prueba gratuita</h3>
      <p>
        Al registrarte para la prueba gratuita de 7 días en lexyondigital.com.mx, recabamos el nombre y giro
        de tu negocio, tu nombre, teléfono y correo, y tu dirección IP (esta última únicamente con fines de
        seguridad para prevenir abuso del formulario; se elimina a las 24 horas).
      </p>
      <h3>2.5 Si te registras en el directorio de abogados, contadores o profesionales de la salud</h3>
      <p>
        Al registrarte en el directorio de LexyonLegal (lexyondigital.com.mx/abogados), LexyonContable
        (lexyondigital.com.mx/contadores) o LexyonSalud (lexyondigital.com.mx/salud) recabamos tu nombre, título, despacho, número de cédula profesional,
        estado y ciudad, especialidades, modalidad de atención, años de experiencia, descripción de tu práctica,
        sitio web, teléfono y correo. Si lo decides, también tu <strong>fotografía</strong>, que solo se publica
        con tu autorización expresa y después de que el equipo la revisa. Al guardarla la recortamos y le
        quitamos los datos ocultos del archivo (por ejemplo, la ubicación y el modelo del teléfono).
      </p>
      <p>
        En tu perfil público se muestran tu nombre, título, despacho, ciudad y estado, especialidades, modalidad,
        años de experiencia, descripción, sitio web, si tu cédula fue verificada y, en su caso, tu fotografía. Tu
        número de cédula, teléfono y correo <strong>no se publican</strong>: el número de cédula solo se usa para
        verificarlo en el Registro Nacional de Profesionistas. Puedes editar tu perfil o quitar tu fotografía en
        cualquier momento desde tu panel, y pedir la baja del directorio escribiendo a{" "}
        <a href="mailto:abogados@lexyondigital.com.mx">abogados@lexyondigital.com.mx</a> o{" "}
        <a href="mailto:contadores@lexyondigital.com.mx">contadores@lexyondigital.com.mx</a> (en salud, a contacto@lexyondigital.com.mx); al
        darte de baja también borramos tu fotografía.
        El detalle completo está en el <Link href="/privacidad/profesionales">Aviso de privacidad profesionales</Link>.
      </p>
      <h3>2.6 Si escribes a un profesional del directorio</h3>
      <p>
        Cuando envías una solicitud a un abogado o contador desde su perfil, recabamos tu nombre, teléfono,
        correo (opcional) y tu mensaje, y se los hacemos llegar a ese profesional para que te contacte. Los
        honorarios y el servicio los acuerdas directamente con él; LexyonDigital no presta esos servicios. El detalle
        completo está en el <Link href="/privacidad/clientes">Aviso de privacidad clientes</Link>.
      </p>
      <h3 id="app-movil">2.7 Si usas la app de LexyonDigital</h3>
      <p>
        La app de LexyonDigital es la aplicación para Android con la que los usuarios de una cuenta de la plataforma atienden sus
        conversaciones, contactos, citas, expedientes y visitas desde el celular. Usa la misma cuenta y los mismos datos de
        la sección 2.2 y, según las funciones que uses, además recaba:
      </p>
      <ul>
        <li>
          <strong>Ubicación al momento:</strong> cuando abres las visitas o marcas una, para mostrarte qué contactos tienes
          cerca y confirmar que estuviste ahí.
        </li>
        <li>
          <strong>Ubicación en segundo plano durante la jornada:</strong> solo si tu empresa activó el rastreo de rutas y tú
          aceptaste sus términos. Mientras tu jornada está abierta, la app registra tu ubicación cada vez que avanzas unos
          100 metros o pasan 3 minutos, <strong>incluso con la app cerrada o sin usarla</strong>, y verás un aviso fijo en la
          barra de notificaciones. Al terminar la jornada se deja de registrar. Antes de pedirte el permiso, la app te explica
          este uso en una pantalla propia. Tu empresa ve tu ruta, tus visitas y los kilómetros recorridos. Los puntos de la
          ruta se borran a los 90 días.
        </li>
        <li>
          <strong>Cámara y micrófono:</strong> solo cuando tú tomas una foto, escaneas un documento o grabas una nota de voz
          para enviarla o subirla. La app no graba nada en segundo plano. El escaneo de documentos se procesa en el propio
          celular.
        </li>
        <li>
          <strong>Archivos:</strong> solo los que tú eliges subir.
        </li>
        <li>
          <strong>Notificaciones y datos del celular:</strong> un identificador del celular para enviarte avisos (por el
          servicio de notificaciones de Google) y, al aceptar los términos del rastreo, el modelo del celular y la versión de
          la app.
        </li>
      </ul>
      <p>
        La app no muestra anuncios, no incluye herramientas de medición o publicidad de terceros, y sus datos no se usan para
        publicidad ni se venden. Puedes pedir que se borre tu usuario y sus datos como se explica en{" "}
        <a href="https://app.lexyondigital.com.mx/eliminacion-de-datos" target="_blank" rel="noreferrer">
          Instrucciones de eliminación de datos
        </a>
        .
      </p>

      <h2>3. Finalidades del tratamiento</h2>
      <p>Usamos tus datos personales para las siguientes finalidades, necesarias para el servicio que contrataste o para el servicio que el negocio con el que interactúas nos contrató:</p>
      <ul>
        <li>Operar el agente de inteligencia artificial que responde mensajes de WhatsApp, Messenger e Instagram, incluyendo generar respuestas automáticas con base en el contenido de la conversación, y permitir que el equipo del negocio vea y conteste esas conversaciones y los comentarios de sus publicaciones de Facebook e Instagram.</li>
        <li>Agendar, reagendar o cancelar citas cuando lo solicites.</li>
        <li>Realizar o recibir llamadas telefónicas, incluyendo llamadas atendidas por un agente de voz con inteligencia artificial.</li>
        <li>Enviar correos electrónicos, SMS o campañas de mensajería autorizadas por el negocio del que eres contacto, y recibir tus respuestas.</li>
        <li>Tramitar ante el operador telefónico la asignación de números a nombre de los negocios que lo soliciten, incluida su validación regulatoria.</li>
        <li>Administrar tu cuenta de usuario de la plataforma, incluyendo autenticación y control de accesos.</li>
        <li>
          Registrar las visitas y, cuando la empresa usa el rastreo de rutas, la ruta de sus usuarios durante la jornada
          en la app de LexyonDigital, y enviar avisos a esa app.
        </li>
        <li>Procesar pagos y recargas de saldo cuando el servicio lo requiera.</li>
        <li>Dar seguimiento a solicitudes de prueba gratuita y contacto comercial.</li>
        <li>Publicar y mantener los perfiles del directorio de abogados y contadores, verificar la cédula profesional y hacer llegar a cada profesional las solicitudes que recibe.</li>
        <li>Guardar constancia de la aceptación de los Términos, de este Aviso y de los avisos legales de la plataforma, para acreditarla ante cualquier aclaración o reclamación.</li>
        <li>Cumplir obligaciones legales y atender requerimientos de autoridad competente.</li>
      </ul>
      <p>
        Finalidades secundarias (no necesarias para el servicio, pero que nos permiten mejorar nuestra
        relación contigo): envío de comunicaciones informativas o promocionales sobre LexyonDigital. Puedes
        oponerte a estas finalidades secundarias en cualquier momento sin que esto afecte el servicio
        principal, usando los medios de contacto de la sección 8.
      </p>

      <h2>4. Proveedores de servicios de terceros</h2>
      <p>
        Para operar el servicio contratamos proveedores de servicios de terceros, a quienes entregamos solo los datos
        estrictamente necesarios. Estos son los tipos de servicio que contratamos:
      </p>
      <div className="-mx-1 overflow-x-auto px-1">
        <table className="min-w-[600px]">
          <thead>
            <tr>
              <th>Tipo de servicio</th>
              <th>Para qué lo usamos</th>
              <th>Qué datos recibe</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <strong>Mensajería</strong>
              </td>
              <td>Enviar y recibir los mensajes de WhatsApp, Messenger e Instagram, y los comentarios de las publicaciones (Meta).</td>
              <td>Número o identificador de Meta, nombre de perfil y contenido de los mensajes, comentarios y archivos</td>
            </tr>
            <tr>
              <td>
                <strong>Inteligencia artificial</strong>
              </td>
              <td>Generar respuestas de texto, transcribir audios de voz, sintetizar voz, generar imágenes o videos y analizar los documentos que un profesional sube a sus expedientes, según la configuración de cada cuenta.</td>
              <td>Contenido de las conversaciones y, cuando el negocio usa esas funciones, audios, imágenes o videos de referencia y el contenido de los documentos que se analizan</td>
            </tr>
            <tr>
              <td>
                <strong>Agentes de voz</strong>
              </td>
              <td>Operar las llamadas atendidas por agentes de voz con inteligencia artificial.</td>
              <td>Nombre, teléfono y correo del contacto; grabación y transcripción de la llamada</td>
            </tr>
            <tr>
              <td>
                <strong>Telefonía y SMS</strong>
              </td>
              <td>Enviar y recibir SMS, realizar, desviar y grabar llamadas y, cuando un negocio solicita un número a su nombre, tramitar su validación regulatoria.</td>
              <td>Teléfono, contenido de los SMS, datos y grabación de las llamadas; en su caso, datos de identificación y documentos del negocio</td>
            </tr>
            <tr>
              <td>
                <strong>Calendario, correo y hojas de cálculo</strong>
              </td>
              <td>Agendar citas, enviar correos, respaldar contactos o guardar documentos de expedientes en Google Drive, solo cuando el negocio conecta sus propias cuentas.</td>
              <td>Los datos de citas, correos, contactos o documentos que el negocio decida sincronizar o guardar</td>
            </tr>
            <tr>
              <td>
                <strong>Pagos</strong>
              </td>
              <td>Procesar pagos y recargas de saldo.</td>
              <td>Datos del pago; el número completo de la tarjeta no lo vemos ni lo guardamos</td>
            </tr>
            <tr>
              <td>
                <strong>Alojamiento y almacenamiento en la nube</strong>
              </td>
              <td>Guardar la información en la base de datos y el almacenamiento de archivos, y sus copias de seguridad cifradas.</td>
              <td>Toda la información de la plataforma</td>
            </tr>
            <tr>
              <td>
                <strong>Servidores y correo electrónico</strong>
              </td>
              <td>Hacer funcionar el sitio y la aplicación, y enviar y recibir correos.</td>
              <td>Solo la hospedan; no la usan por su cuenta</td>
            </tr>
            <tr>
              <td>
                <strong>Notificaciones del celular</strong>
              </td>
              <td>Hacer llegar los avisos a la app de LexyonDigital (servicio de notificaciones de Google).</td>
              <td>Identificador del celular para notificaciones y el texto del aviso</td>
            </tr>
            <tr>
              <td>
                <strong>Seguridad</strong>
              </td>
              <td>Verificar que quien llena un formulario es una persona y no un programa automatizado.</td>
              <td>Datos técnicos de la visita</td>
            </tr>
            <tr>
              <td>
                <strong>Medición y publicidad</strong>
              </td>
              <td>Medir el uso del sitio y la eficacia de nuestros anuncios, solo si aceptas las cookies de medición (sección 9).</td>
              <td>Identificadores de cookies y páginas vistas</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Estos proveedores tratan los datos por nuestra cuenta y según nuestras instrucciones (encargados), con obligación
        de confidencialidad, por lo que
        entregárselos no es una transferencia en términos del artículo 2, fracción XX, de la LFPDPPP. También podemos
        entregar datos a autoridades cuando una ley o una autoridad competente lo exija, en los casos que el artículo 36 de
        la LFPDPPP permite sin tu consentimiento. No vendemos tus datos personales ni los compartimos con terceros para
        fines distintos a los descritos en este aviso.
      </p>

      <h3 id="google">4.1 Datos de tus cuentas de Google</h3>
      <p>
        Si un negocio conecta su cuenta de Google a la plataforma, solo pedimos los permisos necesarios para la función
        que activa, y la plataforma solo usa esos datos para darle esa función:
      </p>
      <ul>
        <li>
          <strong>Gmail (enviar correos):</strong> enviar desde su cuenta los correos que el negocio escribe o programa
          en la plataforma. No leemos su bandeja de entrada.
        </li>
        <li>
          <strong>Google Calendar:</strong> crear, mover y borrar las citas que se agendan en la plataforma y consultar
          su disponibilidad para no encimarlas.
        </li>
        <li>
          <strong>Google Sheets:</strong> importar y exportar contactos y reportes en las hojas que el negocio elige o
          que la plataforma crea.
        </li>
        <li>
          <strong>Google Drive (solo archivos creados por la plataforma):</strong> guardar, abrir y mandar a la
          papelera los documentos de los expedientes en la carpeta «LexyonDigital». No vemos los demás archivos de su
          Drive.
        </li>
        <li>
          <strong>Correo de la cuenta de Google:</strong> mostrar qué cuenta está conectada.
        </li>
      </ul>
      <p>
        <strong>Qué datos de Google guardamos.</strong> Solo el correo de la cuenta conectada, los tokens de acceso
        y los identificadores de lo que la plataforma crea (citas en Calendar, hojas en Sheets y archivos en Drive),
        para poder actualizarlos después. No guardamos el contenido de su bandeja de entrada, de sus demás eventos
        ni de sus demás hojas o archivos; la disponibilidad del calendario se consulta en el momento y no se guarda.
      </p>
      <p>
        <strong>Con quién se comparten.</strong> No vendemos ni rentamos estos datos, no los damos a plataformas de
        publicidad ni a corredores de datos, y no los usamos para publicidad ni para evaluar crédito. Solo pasan por los
        proveedores que necesitamos para dar la función que el negocio pidió (sección 4): el alojamiento de la base de
        datos y de los servidores, y los siguientes proveedores de inteligencia artificial, siempre por su API de pago
        para empresas, cuyas condiciones prohíben usar lo que reciben para entrenar sus modelos:
      </p>
      <ul>
        <li>
          <strong>Documentos de Drive:</strong> solo cuando el profesional elige «Analizar con IA» un documento de un
          expediente, ese documento se manda a OpenAI (lectura de páginas escaneadas y análisis) o a Anthropic
          (análisis avanzado). Los demás archivos de Drive nunca se mandan.
        </li>
        <li>
          <strong>Disponibilidad de Google Calendar:</strong> se usa en nuestros servidores para calcular los
          horarios libres. Al agente de IA que agenda citas (OpenAI, Anthropic o Alibaba Cloud, según el plan) solo
          le llegan los horarios libres que resultan, nunca los títulos ni los detalles de los eventos.
        </li>
        <li>
          <strong>Gmail y Google Sheets:</strong> no se mandan a ningún proveedor de inteligencia artificial.
        </li>
      </ul>
      <p>
        Si el negocio configuró sus propias llaves de inteligencia artificial, estos datos van a su propia cuenta con
        ese proveedor. También podemos entregarlos por mandato de ley.
      </p>
      <p>
        <strong>Cómo los protegemos.</strong> Toda la comunicación con Google y con la plataforma va cifrada con
        HTTPS/TLS. Los tokens de acceso se guardan cifrados con AES-256-GCM, la base de datos está cifrada en reposo y
        cada cuenta solo puede ver su propia información (controles de acceso a nivel de fila). Nuestro personal no
        consulta estos datos salvo con permiso del negocio, por seguridad o por obligación legal.
      </p>
      <p>
        <strong>Cuánto tiempo y cómo se borran.</strong> Los conservamos mientras la cuenta de Google siga conectada.
        El negocio puede desconectarla en cualquier momento desde la plataforma (Configuración) o desde{" "}
        <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">
          myaccount.google.com/permissions
        </a>
        ; al hacerlo borramos de inmediato los tokens y el correo de la cuenta conectada. Los identificadores de
        citas, hojas y archivos se borran junto con la cita, el contacto o el expediente, o a los 30 días de cancelar
        la cuenta de la plataforma (sección 7). Lo que ya está en su Calendar, Sheets o Drive sigue siendo suyo. Para
        pedir que borremos antes estos datos, escribe a{" "}
        <a href="mailto:contacto@lexyondigital.com.mx">contacto@lexyondigital.com.mx</a> o sigue los pasos de{" "}
        <a href="https://app.lexyondigital.com.mx/eliminacion-de-datos" target="_blank" rel="noreferrer">
          app.lexyondigital.com.mx/eliminacion-de-datos
        </a>
        .
      </p>
      <p>
        El uso y la transferencia que LexyonDigital hace de la información recibida de las API de Google se apegan a
        la{" "}
        <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">
          Política de datos de usuario de los servicios de API de Google
        </a>
        , incluidos sus requisitos de uso limitado (Limited Use): no usamos estos datos para entrenar modelos de
        inteligencia artificial generales ni para nada distinto de las funciones descritas aquí.
      </p>

      <h3 id="meta">4.2 Datos que recibimos de Meta (WhatsApp, Messenger, Instagram y Facebook)</h3>
      <p>
        Los mensajes, comentarios, archivos, nombres e identificadores que Meta nos entrega (sección 2.1) los tratamos
        por cuenta del negocio que conectó su número, Página o cuenta. No los vendemos, no los usamos para nuestra
        publicidad ni para entrenar modelos de inteligencia artificial. Solo pasan por estos proveedores:
      </p>
      <ul>
        <li>
          <strong>Base de datos y archivos:</strong> Supabase.
        </li>
        <li>
          <strong>Servidores donde funciona la plataforma:</strong> Hostinger.
        </li>
        <li>
          <strong>Copias de seguridad:</strong> se guardan cifradas en Cloudflare, y el proceso diario que las crea y las
          comprueba corre en los servidores de GitHub.
        </li>
        <li>
          <strong>Agente de inteligencia artificial y sugerencias de respuesta:</strong> OpenAI, Anthropic o Alibaba
          Cloud, según el plan y la configuración del negocio. Reciben el contenido de la conversación y los datos del
          contacto necesarios para contestar. Si el proveedor elegido falla, puede contestar otro de esta lista.
        </li>
        <li>
          <strong>Notas de voz:</strong> ElevenLabs u OpenAI, para pasarlas a texto o para contestar con voz, cuando el
          negocio usa esa función.
        </li>
        <li>
          <strong>Avisos en el celular del equipo del negocio:</strong> Google, que recibe el texto del aviso (el nombre
          del contacto y parte del mensaje).
        </li>
      </ul>
      <p>
        Si el negocio configuró sus propias llaves de inteligencia artificial, el contenido va a su propia cuenta con ese
        proveedor.
      </p>

      <h2>5. Transferencia internacional de datos</h2>
      <p>
        Parte de los datos personales que tratamos se almacenan y procesan fuera de México. Nuestra base de
        datos principal está hospedada en servidores ubicados en <strong>Estados Unidos</strong>, y los
        proveedores de la sección 4 operan, en su mayoría, desde Estados Unidos u otros países fuera de
        México, incluido Singapur. Lo hacen como encargados, con las mismas obligaciones de confidencialidad y seguridad que tenemos
        nosotros y solo para prestarnos el servicio contratado. Si en el futuro necesitáramos transferir tus datos a un
        tercero fuera de México para un fin distinto, te lo informaremos y, cuando la ley lo pida, te pediremos tu
        consentimiento.
      </p>

      <h2>6. Medidas de seguridad</h2>
      <p>
        Implementamos medidas técnicas razonables para proteger tus datos personales, entre ellas: cifrado
        AES-256-GCM de las credenciales de acceso a servicios de terceros almacenadas en nuestra base de
        datos, controles de acceso a nivel de fila que restringen que cada cuenta solo vea su propia
        información, verificación en dos pasos para el acceso administrativo, y verificación de firma
        criptográfica en las notificaciones que recibimos de WhatsApp y otros proveedores. No obstante,
        ningún sistema es infalible: no garantizamos la seguridad absoluta de la información y, en caso de
        un incidente que comprometa tus datos, te notificaremos conforme lo exige la ley aplicable.
      </p>

      <h2>7. Conservación y eliminación de datos</h2>
      <p>
        Conservamos tus datos personales mientras exista una relación contractual vigente con el negocio del
        que eres contacto o mientras tu cuenta de plataforma esté activa. Si una cuenta de plataforma se
        cancela, sus datos asociados se eliminan de forma automática a los 30 días de la cancelación. Si un
        contacto se elimina del CRM de un negocio, el contenido de sus conversaciones asociadas también se
        elimina en ese momento. Las copias de seguridad (respaldos) cifradas de la base de datos y de los
        archivos se conservan hasta 30 días (copias diarias) y hasta 12 meses (una copia al mes), con el único
        fin de recuperar la información ante fallas, y después se borran solas. Las constancias de aceptación de
        documentos legales (sección 2.2) se conservan aun después de cancelar la cuenta, hasta por 10 años, solo para
        acreditar esa aceptación ante una aclaración, reclamación o requerimiento de autoridad. Si un negocio desconecta su Página de Facebook o su cuenta de Instagram, dejamos de
        recibir mensajes nuevos por ese medio; las conversaciones ya recibidas se conservan en su CRM hasta que el
        negocio las elimine o se cancele su cuenta. Si eliminas un mensaje que enviaste por Instagram, borramos lo
        que decía y su archivo, y el negocio solo ve que lo eliminaste. Si eliminas un comentario de Facebook o Instagram,
        lo quitamos y borramos su texto cuando Meta nos avisa o al comprobar que ya no existe. Si quieres conocer más acerca de cómo solicitar la eliminación de tus datos,
        da clic en el siguiente enlace:{" "}
        <a href="https://app.lexyondigital.com.mx/eliminacion-de-datos" target="_blank" rel="noreferrer">
          Instrucciones de eliminación de datos
        </a>
        .
      </p>

      <h2>8. Derechos ARCO y cómo ejercerlos</h2>
      <p>
        Tienes derecho a Acceder a tus datos personales, Rectificarlos si son inexactos, Cancelarlos cuando
        consideres que no se requieren para alguna de las finalidades señaladas, y Oponerte al tratamiento de
        los mismos para fines específicos (derechos ARCO). También puedes revocar el consentimiento que, en
        su caso, nos hayas otorgado.
      </p>
      <p>
        Para ejercer cualquiera de estos derechos, escribe a{" "}
        <a href="mailto:privacidad@lexyondigital.com.mx">privacidad@lexyondigital.com.mx</a> indicando tu nombre, un medio
        para responderte, una copia de tu identificación (o la de tu representante y el documento que lo acredite), el
        medio por el que tuviste contacto con nosotros (por ejemplo, el negocio cuyo WhatsApp usaste) y el derecho que
        deseas ejercer. Si tu solicitud corresponde a datos tratados por LexyonDigital por cuenta de un
        negocio cliente, podemos canalizarla a dicho negocio como responsable primario de esos datos.
      </p>
      <p>
        Te responderemos en un máximo de 20 días hábiles y, si procede, haremos efectiva tu solicitud dentro de los 15
        días hábiles siguientes; cada plazo puede ampliarse una sola vez por un periodo igual cuando el caso lo justifique
        (artículo 31 de la LFPDPPP). Si no recibes respuesta o no estás de acuerdo con ella, puedes acudir a la
        Secretaría Anticorrupción y Buen Gobierno dentro de los 15 días siguientes a la respuesta (artículo 40 de la
        LFPDPPP).
      </p>

      <h2>9. Uso de cookies</h2>
      <p>
        El sitio lexyondigital.com.mx usa cookies técnicas necesarias para funcionar. Las cookies de medición y
        publicidad de terceros solo se activan si pulsas &quot;Aceptar&quot; en el aviso de
        cookies; tu decisión se recuerda 12 meses y puedes cambiarla en &quot;Preferencias de cookies&quot;, al pie de
        cada página. Consulta el detalle completo en nuestra <Link href="/cookies">Política de Cookies</Link>.
      </p>

      <h2>10. Cambios a este aviso</h2>
      <p>
        Podemos modificar este Aviso de Privacidad para reflejar cambios en nuestras prácticas o en la
        legislación aplicable. Publicaremos cualquier cambio en esta misma página indicando la fecha de
        última actualización.
      </p>

      <h2>11. Contacto</h2>
      <p>
        Para cualquier duda sobre este aviso: <a href="mailto:privacidad@lexyondigital.com.mx">privacidad@lexyondigital.com.mx</a>.
      </p>
    </LegalLayout>
  );
}
