import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/LegalLayout";
import { metadataPagina } from "@/lib/metadata-pagina";
import { PAQUETES, pesos } from "@/lib/planes";

export const metadata: Metadata = metadataPagina({
  titulo: "Términos y Condiciones — LexyonDigital",
  descripcion: "Términos y condiciones de uso de la plataforma LexyonDigital.",
  ruta: "/terminos",
});

export default function TerminosPage() {
  return (
    <LegalLayout titulo="Términos y Condiciones" actualizado="21 de diciembre de 2026">
      <h2>1. Quiénes somos y a qué aplican estos términos</h2>
      <p>
        Estos Términos y Condiciones rigen el uso de la plataforma LexyonDigital, operada por{" "}
        <strong>CONSULTINGOLD S.A.S. DE C.V.</strong> (&quot;LexyonDigital&quot;, &quot;nosotros&quot;),
        accesible en app.lexyondigital.com.mx, y los servicios de diseño de páginas web que ofrecemos en
        www.lexyondigital.com.mx (sección 4.1). Al registrarte, contratar o usar nuestros servicios, aceptas estos
        términos. Si no estás de acuerdo, no debes usarlos. Nuestros datos de contacto, domicilio y RFC están en la
        sección 17.
      </p>

      <h2>2. Descripción del servicio</h2>
      <p>
        LexyonDigital es una plataforma de automatización comercial que incluye, entre otras funciones: un
        agente de atención por WhatsApp con inteligencia artificial, agentes de voz para llamadas telefónicas,
        gestión de contactos y pipelines de venta (CRM), agenda de citas, envío de campañas de correo
        electrónico, y generación de contenido (imágenes y video) con inteligencia artificial. Para despachos
        jurídicos y contables incluye además herramientas para llevar expedientes, obligaciones fiscales e igualas
        (planes Despacho, sección 9); para profesionales de la salud, el expediente clínico (sección 8.5); y el
        directorio público de abogados, contadores y profesionales de la salud LexyonLegal, LexyonContable y
        LexyonSalud (sección 8). No todas las funciones están disponibles en todos los planes.
      </p>
      <p>
        <strong>LexyonDigital no presta servicios legales, contables, fiscales ni médicos.</strong> En esas áreas solo
        operamos el directorio, que pone en contacto al público con profesionales independientes (sección 8.3), y
        ofrecemos herramientas de software para esos profesionales. Ninguna página, mensaje, plantilla o respuesta del
        agente de inteligencia artificial de LexyonDigital es asesoría profesional.
      </p>

      <h2>3. Registro y periodo de prueba</h2>
      <p>
        Puedes registrarte para una prueba gratuita de 7 días sin necesidad de tarjeta de crédito, con las
        funciones y límites del plan Esencial, sin importar el plan que elijas al registrarte; los planes
        superiores no tienen prueba gratuita y se contratan desde la plataforma. Al finalizar el periodo de prueba sin que se convierta en una
        suscripción de pago, el acceso a la cuenta se suspende.
      </p>
      <p>
        La prueba que se activa desde el plan Directorio (sección 8) dura 7 días, no requiere tarjeta y solo puede
        usarse una vez por cuenta. Incluye el plan Esencial (agente de IA en WhatsApp, agenda, pipeline y hasta 100
        contactos, con 150 respuestas de IA); en la línea de salud suma el expediente clínico, en la de abogados
        Expedientes y en la de contadores Contable, con alertas por la plataforma y por correo.
      </p>
      <p>
        Ninguna prueba incluye campañas, contenido con IA, anuncios de Meta, agentes de voz, recordatorios por
        WhatsApp de Expedientes o Contable ni los planes Despacho Pro y Despacho IA. La
        cuenta muestra en Mi plan lo que incluye su prueba, solo como información. Al terminar sin contratar un plan de
        pago, la cuenta regresa al plan Directorio gratuito, sin cobro y sin perder su perfil en el directorio. El
        WhatsApp conectado sigue conectado, pero el agente deja de responder hasta que contrates un plan que incluya
        respuestas.
      </p>
      <p>
        Eres responsable de la veracidad de la información que proporciones al registrarte y de mantener la
        confidencialidad de tus credenciales de acceso.
      </p>

      <h2>4. Planes, precios y pagos</h2>
      <p>
        La plataforma se contrata en uno de los siguientes planes. Todos los precios están en pesos mexicanos
        (MXN) e <strong>incluyen el Impuesto al Valor Agregado (IVA)</strong>; el plan anual equivale a doce
        meses con un 5 % de descuento:
      </p>
      <ul>
        {PAQUETES.map((p) => (
          <li key={p.clave}>
            <strong>{p.nombre}</strong>: {pesos(p.mensual)} MXN al mes, o {pesos(p.anual)} MXN al año, IVA incluido.
          </li>
        ))}
        <li>
          <strong>Despacho Pro</strong> (abogados y contadores): $449 MXN al mes, o $5,119 MXN al año, IVA incluido.
        </li>
        <li>
          <strong>Despacho IA</strong> (abogados y contadores): $899 MXN al mes, o $10,249 MXN al año, IVA incluido.
        </li>
      </ul>
      <p>
        El plan <strong>Directorio</strong> es gratuito y no vence (sección 8). Los precios anteriores son los que pagas. Los límites y funciones de cada plan (usuarios, contactos, números de WhatsApp, respuestas del agente
        de inteligencia artificial, profesionales con agenda, automatizaciones, páginas web, reportes y
        módulos incluidos), así como los precios de los extras y complementos y las tarifas del saldo
        prepago, son los
        publicados en nuestra <a href="/precios">página de precios</a>, que forma parte de estos términos. Si
        contrataste condiciones especiales por escrito con LexyonDigital, prevalecen esas condiciones. Ningún vendedor,
        comisionista o distribuidor puede ofrecerte precios, descuentos o condiciones distintas a las publicadas o a
        las que LexyonDigital te confirme por escrito.
      </p>
      <p>
        La suscripción se paga por adelantado, mensual o anualmente según la modalidad elegida, y se renueva
        automáticamente al término de cada periodo con el mismo método de pago mientras no la canceles. La fecha
        de renovación y el monto se ven en todo momento en Mi plan. Los planes de la plataforma no tienen plazo
        forzoso (los planes Todo en uno de páginas web y Landing Express en 12 pagos sí tienen plazo; ver sección 4.1): puedes cambiar de plan o
        cancelar en cualquier momento desde Mi plan o escribiendo a{" "}
        <a href="mailto:contacto@lexyondigital.com.mx">contacto@lexyondigital.com.mx</a>, sin penalización, y
        el cambio aplica a partir del siguiente periodo de facturación. Al cancelar conservas el acceso hasta el
        fin del periodo pagado. Los periodos ya pagados no se reembolsan por cancelar a mitad de periodo; si el
        servicio no se presta o se interrumpe por causas que nos sean imputables, te reembolsamos o bonificamos
        la parte proporcional, además de la bonificación que corresponda conforme a la Ley Federal de
        Protección al Consumidor.
      </p>
      <p>
        <strong>Derecho de revocación.</strong> Como contratas a distancia, puedes revocar la contratación de un plan
        de pago de la plataforma dentro de los 5 días hábiles siguientes a tu primer pago de ese plan, sin
        responsabilidad alguna, escribiendo a{" "}
        <a href="mailto:contacto@lexyondigital.com.mx">contacto@lexyondigital.com.mx</a>. Cancelamos el plan y te
        devolvemos el total pagado al mismo medio de pago dentro de los 5 días hábiles siguientes a tu aviso. Aplica a la
        primera contratación de cada plan, no a sus renovaciones. Las páginas web tienen su propio derecho de revocación
        (sección 4.1) y las recargas de saldo, el de la sección 6.
      </p>
      <p>
        Al alcanzar un límite de tu plan, lo que ya tienes sigue funcionando, pero no podrás crear más
        elementos de ese tipo hasta que contrates un extra o cambies de plan. Los contactos que te escriben
        por WhatsApp se registran siempre, aunque hayas llegado al límite. Cambiar a un plan menor no elimina
        tu información; solo restringe la creación de nuevos elementos y el acceso a los módulos que el nuevo
        plan no incluye.
      </p>
      <p>
        El servicio de implementación (conexión con Meta, configuración del agente, plantillas y flujos) es
        opcional, se cobra en un solo pago y no forma parte de la suscripción mensual. Podemos modificar los
        precios con al menos 30 días naturales de aviso previo por correo electrónico y dentro de la plataforma; el
        nuevo precio aplica a partir del siguiente periodo de facturación y nunca a periodos ya pagados. Si no
        estás de acuerdo, puedes cancelar antes de que aplique, sin penalización. Te entregamos factura (CFDI)
        de cada pago cuando nos proporcionas tus datos fiscales.
      </p>

      <h3 id="paginas-web">4.1 Páginas web</h3>
      <p>
        Ofrecemos tres planes de páginas web y proyectos a la medida. Todos incluyen adaptación a celular, botón de
        WhatsApp, formulario de contacto, y dominio y hosting durante el primer año. Lo que incluye cada plan y sus
        precios vigentes están en la <Link href="/servicios/paginas-web-seo">página de páginas web</Link>, que forma
        parte de estos términos. Todos los precios están en pesos mexicanos e incluyen IVA.
      </p>
      <ul>
        <li>
          <strong>Landing Express</strong> (12 pagos mensuales de $199 con cargo automático a tu tarjeta, total
          $2,388, o $1,599 de contado). Página de una sección hecha a partir de una plantilla de tu giro que nuestro equipo
          adapta con inteligencia artificial, sin diseño a la medida: incluye 2 propuestas de diseño para elegir y 2
          rondas de cambios. No incluye blog, SEO, agente de IA ni la plataforma; puedes sumar el plan Esencial cuando
          quieras. Los 12 pagos tienen un precio total mayor que el de contado; no son meses sin intereses. Si pagas
          en mensualidades y quieres liquidar antes, pagas lo que falte para llegar a $1,599 (si ya pagaste esa
          cantidad o más, no pagas nada adicional). Desde el segundo año, el dominio y el hosting se renuevan por $790
          al año.
        </li>
        <li>
          <strong>Landing Todo en uno</strong> ($499 al mes durante 12 meses, total $5,988, o $5,799 al año en un solo
          pago) y <strong>Sitio Negocio Todo en uno</strong> ($779 al mes durante 12 meses, total $9,348, o $8,990 al
          año en un solo pago). La página la hace un diseñador, con 3 propuestas de diseño para elegir: Landing es de
          una sección con 2 rondas de cambios, y Sitio Negocio de hasta 5 secciones con 3 rondas de cambios, blog y SEO
          básico. Ambos incluyen, durante los 12 meses, el plan Esencial de la plataforma (agente de IA en WhatsApp con
          300 respuestas al mes, agenda, pipeline y 300 contactos). Se contratan por un plazo forzoso de{" "}
          <strong>12 meses</strong>. Si quieres terminar antes, pagas solo la diferencia entre lo que ya pagaste y el
          precio anual de tu plan (si ya pagaste esa cantidad o más, no pagas nada adicional), y tu página y el plan
          siguen activos hasta completar los 12 meses. Al cumplir los 12 meses eliges: seguir con dominio, hosting y
          el plan Esencial por $289 al mes, sin plazo forzoso, o mantener solo el dominio y el hosting por $790 al
          año.
        </li>
        <li>
          <strong>Proyectos a la medida</strong> (Sitio Pro de más de 5 secciones, tiendas en línea, catálogos,
          agenda o pagos en línea, entre otros). Se cotizan por escrito antes de contratar; la cotización indica
          precio total, lo que incluye, rondas de cambios, plazo de entrega y condiciones de renovación, y forma parte
          de estos términos.
        </li>
      </ul>
      <p>
        Cualquier renovación de dominio, hosting o plataforma te la avisamos por correo al menos 30 días naturales
        antes de cobrarla, con su precio; si no la quieres, puedes cancelarla antes sin costo. Si no renuevas,
        dejamos de publicar la página. El dominio está a tu nombre: si lo pides antes de que venza, te damos sus
        accesos o lo transferimos sin costo al proveedor que elijas para que lo renueves por tu cuenta. Si nos lo
        pides, también te regresamos el contenido que nos entregaste (textos, logotipo y fotografías).
      </p>
      <p>
        <strong>Promoción por tiempo limitado.</strong> En los planes Landing Express, Landing Todo en uno y Sitio
        Negocio Todo en uno contratados hasta el 31 de enero de 2027, conectamos sin costo tu dominio (el incluido o
        uno que ya tengas) y configuramos Google Analytics en tu página. Necesitamos acceso a tu dominio y a una
        cuenta de Google a tu nombre. La promoción no es canjeable por dinero ni por descuentos y no aplica a
        proyectos a la medida, salvo que la cotización lo diga.
      </p>
      <p>
        <strong>Proceso y entrega.</strong> Al contratar te pedimos la información de tu negocio (textos, logotipo,
        fotografías, servicios y datos de contacto). Con ella te presentamos las propuestas incluidas en tu plan,
        eliges una y haces tus cambios dentro de las rondas incluidas; cada ronda reúne en una sola lista los cambios
        que nos pides. Entregamos la página publicada en un plazo <strong>máximo de 10 días hábiles</strong> contados
        desde que recibimos tu información completa; el tiempo que tardes en elegir una propuesta o en mandarnos tus
        cambios no cuenta dentro de ese plazo. Si no cumplimos el plazo por causas que nos sean imputables, puedes
        cancelar y te devolvemos lo que hayas pagado. Si pasan 30
        días naturales sin que nos entregues la información o tus comentarios, pausamos el proyecto hasta que lo
        hagas, sin que eso cambie el precio ni los plazos de pago. Los cambios fuera de las rondas incluidas cuestan
        $290 cada uno (o los paquetes publicados).
      </p>
      <p>
        <strong>Lo que no incluye.</strong> No garantizamos un lugar específico en los resultados de Google ni un
        número de visitas o ventas: el SEO básico prepara la página para que Google la entienda, pero el
        posicionamiento depende de factores que no controlamos. No incluye la redacción de textos largos,
        fotografías de bancos de imágenes de pago, anuncios, el costo de pasarelas de pago de terceros ni los mensajes
        de WhatsApp, que cobra Meta (sección 5).
      </p>
      <p>
        <strong>Tu contenido.</strong> Eres responsable de tener los derechos sobre los textos, imágenes, marcas y
        datos que nos entregas y de que tu página cumpla con las leyes que aplican a tu negocio (por ejemplo, tener
        tu propio aviso de privacidad). El dominio, cuando está incluido, se registra a tu nombre y es tuyo, igual
        que el contenido que nos entregas. El diseño, el código y las plantillas de la página son de LexyonDigital:
        tienes el uso de tu página mientras esté vigente tu plan o su renovación, la hospedamos y administramos
        nosotros, y no entregamos sus archivos ni la trasladamos a otro proveedor.
      </p>
      <p>
        <strong>Garantía.</strong> Durante los 90 días naturales siguientes a la publicación corregimos sin costo
        las fallas de funcionamiento que nos sean imputables (por ejemplo, enlaces o formularios que no funcionan, o
        secciones que no se ven bien en celular). La garantía no cubre cambios de contenido ni de diseño, ni fallas
        causadas por cambios hechos por ti o por terceros.
      </p>
      <p>
        <strong>Derecho de revocación.</strong> Puedes revocar la contratación de una página web dentro de los 5
        días hábiles siguientes a la contratación, sin responsabilidad alguna, escribiendo a{" "}
        <a href="mailto:contacto@lexyondigital.com.mx">contacto@lexyondigital.com.mx</a>. Te devolvemos el total
        pagado al mismo medio de pago dentro de los 5 días hábiles siguientes a tu aviso.
      </p>
      <p>
        <strong>Pagos mensuales no cubiertos.</strong> En los planes con mensualidades (Landing Express en 12 pagos y
        Todo en uno mes a mes), si un cargo no pasa te avisamos y lo reintentamos. Si pasan 30 días naturales sin
        pago, podemos suspender la publicación de la página y el plan de la plataforma hasta que regularices tu pago;
        la información no se borra durante los siguientes 30 días.
      </p>


      <h2>5. Mensajes de WhatsApp: cargos de Meta</h2>
      <p>
        <strong>El costo de los mensajes de WhatsApp no está incluido en ningún plan ni en ninguna página web.</strong>{" "}
        Meta Platforms cobra, conforme a su tarifa vigente y directamente al método de pago que registres en tu
        cuenta de WhatsApp Business, los mensajes que envía tu número: los mensajes de plantilla (los que la empresa
        envía primero, como campañas, promociones, recordatorios o avisos) y, a partir del volumen gratuito que Meta
        fije cada mes por número, también las respuestas a quien te escribe, incluidas las del agente de inteligencia
        artificial. Esa relación de pago es entre tú y Meta: LexyonDigital no cobra, factura ni reembolsa esos
        cargos, no controla sus tarifas y no es responsable de sus cambios. Las tarifas que mostramos en nuestro
        sitio son solo de referencia.
      </p>
      <p>
        Eres responsable de mantener un método de pago válido ante Meta. Si Meta suspende el envío de mensajes
        por falta de pago, por la calidad de tu número o por incumplir sus políticas, la plataforma no podrá
        enviar mensajes desde ese número, sin que esto genere responsabilidad para LexyonDigital ni reduzca el
        precio de tu plan.
      </p>

      <h2>6. Saldo prepago, recargas y facturación</h2>
      <p>
        Las llamadas con agentes de voz con inteligencia artificial, la generación de video y las
        estrategias de contenido no están incluidos en ningún plan: se pagan,
        por defecto, mediante un <strong>saldo prepago en dólares americanos (USD)</strong> que recargas y
        administras desde la sección de Configuración de tu cuenta. Para usar esas funciones debes tener saldo
        disponible. Cada uso se descuenta del saldo conforme a las tarifas en USD publicadas en nuestra{" "}
        <a href="/precios">página de precios</a> vigentes al momento del uso; a las recargas se les agrega el IVA
        correspondiente. Puedes recargar tu saldo en cualquier momento
        mediante tarjeta a través de Stripe, nuestro procesador de pagos. Te notificaremos dentro de la
        plataforma y por correo cuando tu saldo esté próximo a agotarse; si se agota por completo, esas
        funciones se bloquean hasta que recargues.
      </p>
      <p>
        Puedes revocar una recarga de saldo dentro de los 5 días hábiles siguientes a hacerla, escribiendo a{" "}
        <a href="mailto:contacto@lexyondigital.com.mx">contacto@lexyondigital.com.mx</a>: te devolvemos la parte de esa
        recarga que no hayas usado, al mismo medio de pago y dentro de los 5 días hábiles siguientes a tu aviso. Pasado
        ese plazo, las recargas <strong>no son reembolsables</strong> en efectivo, salvo que la ley aplicable disponga
        lo contrario o que el saldo no se pueda usar por causas que nos sean imputables; el saldo no vence mientras tu
        cuenta esté activa. Un administrador de tu cuenta elige, dentro de la plataforma, cómo usar la inteligencia
        artificial: <strong>con los créditos de LexyonDigital</strong> (usamos nuestras credenciales y cada uso se
        descuenta de los créditos de tu plan o de tu saldo según la tarifa del modelo, publicada en la <a href="/precios">página de precios</a>;
        al elegir esta opción aceptas estos términos y esas tarifas) o <strong>con sus propias credenciales</strong>{" "}
        (API keys) de los proveedores de inteligencia artificial, caso en el cual el costo de uso lo paga
        directamente al proveedor correspondiente y no se descuenta saldo con LexyonDigital. Lo que no se cubra
        con una credencial propia se descuenta del saldo prepago. Cada plan incluye una bolsa mensual de créditos de
        IA con las credenciales de LexyonDigital, que se gastan según el evento y el nivel del modelo (respuestas
        del agente, imágenes, videos, análisis de documentos y preguntas sobre ellos; la tabla está en la plataforma, en Mi plan) y
        no se acumulan de un mes a otro. Puedes contratar créditos adicionales como extra mensual. Al agotarse la
        bolsa, cada respuesta adicional del agente se descuenta del saldo o, sin saldo, la conversación pasa a tu
        equipo; las imágenes, los videos y el análisis de documentos se detienen hasta que agregues créditos o empiece el siguiente mes.
      </p>
      <p>
        Las cuotas de suscripción de los planes se rigen por la sección 4 de estos términos.
      </p>

      <h3>6.1 Telefonía: SMS, llamadas y números</h3>
      <p>
        Para enviar SMS y realizar o recibir llamadas desde la plataforma puedes: (a) conectar tu propia cuenta de
        Twilio, caso en el cual Twilio te cobra directamente; (b) usar un teléfono de LexyonDigital, previa
        autorización de LexyonDigital; o (c) solicitar un número a tu nombre a través de LexyonDigital. En las
        opciones (b) y (c), cada SMS, minuto de llamada y, en su caso, la renta mensual del número se descuentan
        de tu saldo prepago al costo real del operador más un margen de servicio, con el IVA incluido. Cada SMS
        enviado desde un número de LexyonDigital lleva al inicio el nombre de tu negocio.
      </p>
      <p>
        Al solicitar un número a tu nombre autorizas a LexyonDigital a enviar tus datos y documentos de
        identificación a Twilio Inc. para su validación regulatoria. La aprobación depende del operador y no está
        garantizada. Sin costo de alta, la renta del primer mes se cobra al asignarse el número y después cada mes
        en la misma fecha. Si tu saldo no alcanza para la renta, el número sigue activo durante 7 días mientras te
        avisamos; si no recargas, se suspenden sus SMS y llamadas y, a los 30 días sin pago, el número se libera
        ante el operador y no es posible recuperarlo. Al cancelar tu cuenta el número también se libera.
      </p>
      <p>
        Eres responsable de contar con el consentimiento de las personas a las que envías SMS o llamas, de no
        enviar contenido engañoso ni masivo no solicitado, de respetar las bajas (STOP/BAJA) y el Registro Público
        para Evitar Publicidad (REPEP), y de informar a tus contactos que las llamadas pueden ser grabadas.
        LexyonDigital puede suspender el servicio de telefonía ante quejas, uso indebido o requerimiento del operador.
      </p>

      <h2>7. Uso aceptable, en especial respecto a WhatsApp</h2>
      <p>
        El uso del canal de WhatsApp a través de nuestra plataforma está sujeto, además de estos términos, a
        las políticas de Meta para la Plataforma de WhatsApp Business (incluyendo su Política Comercial y
        Política de la Plataforma WhatsApp Business). Te comprometes a:
      </p>
      <ul>
        <li>No enviar mensajes masivos no solicitados (spam) ni contenido que viole las políticas de Meta.</li>
        <li>
          Contar con el consentimiento previo de cada persona antes de contactarla por WhatsApp, salvo que
          ella te haya escrito primero. Ese consentimiento no tiene que mencionar WhatsApp por su nombre ni
          recabarse dentro de la propia conversación: basta con una autorización general de esa persona para
          que tu negocio le mande mensajes, obtenida por cualquier medio (tu sitio web, SMS, una llamada
          telefónica, en persona o en papel), conforme a la Política de Mensajería Comercial de WhatsApp
          vigente. Debes respetar la solicitud de baja de cualquier persona aunque te llegue por un canal
          distinto a WhatsApp, y declarar en la plataforma cómo obtuviste ese consentimiento al dar de alta
          tus contactos -- la plataforma te lo va a pedir antes de dejarte mandar mensajes a un contacto
          nuevo.
        </li>
        <li>
          No revender, redistribuir ni cobrar a ningún tercero por el acceso a la Plataforma de WhatsApp
          Business a través de LexyonDigital, ni permitir que un tercero distinto de ti se integre, acceda o
          la use por tu cuenta. La suscripción o el saldo que contrates con nosotros es para el uso de tu
          propio negocio -- esto no te impide cobrar por tus propios productos o servicios, solo revender el
          acceso a WhatsApp en sí. Tampoco puedes usar el nombre o las marcas de Meta sin su autorización.
        </li>
        <li>No usar el servicio para fines ilegales, fraudulentos, difamatorios o que infrinjan derechos de terceros.</li>
        <li>No intentar vulnerar, descompilar o sobrecargar deliberadamente nuestra infraestructura.</li>
      </ul>
      <p>
        El incumplimiento de las políticas de Meta puede resultar en la suspensión de tu número de WhatsApp
        por parte de Meta, fuera de nuestro control. Nos reservamos el derecho de suspender cuentas que
        pongan en riesgo nuestro acceso a la Plataforma de WhatsApp Business.
      </p>

      <h3>7.1 Plantillas legales</h3>
      <p>
        La plataforma ofrece plantillas de aviso de privacidad y de términos y condiciones que se llenan con los datos de tu
        negocio y que puedes editar y publicar en una página de LexyonDigital. Estas plantillas son un punto de partida
        general y <strong>no constituyen asesoría legal</strong>. LexyonDigital no revisa ni valida su contenido, no
        garantiza que cumplan con la legislación aplicable a tu negocio ni que las acepten terceros (por ejemplo, Google u
        otros operadores al registrar tu marca RCS), y no es responsable de los daños, sanciones, reclamaciones o pérdidas
        que se deriven de su uso, de su contenido o de las modificaciones que hagas. Al publicarlas aceptas que eres el
        único responsable de su contenido y de revisarlo, adaptarlo y, en su caso, validarlo con un especialista. Si
        quieres que un abogado las revise, puedes buscar uno en el directorio LexyonLegal (sección 8); LexyonDigital no
        presta ese servicio.
      </p>

      <h2 id="directorio">8. Directorio de abogados, contadores y profesionales de la salud (LexyonLegal, LexyonContable y LexyonSalud)</h2>
      <p>
        LexyonDigital publica en lexyondigital.com.mx/abogados, lexyondigital.com.mx/contadores y
        lexyondigital.com.mx/salud un directorio para que el público encuentre abogados, contadores y profesionales
        de la salud en México y les escriba. En LexyonSalud la cédula profesional es obligatoria y el directorio no
        es un servicio de urgencias. Registrarse y aparecer en el
        directorio es gratis, y LexyonDigital no cobra comisión por los asuntos o clientes que consigas por ese medio.
      </p>
      <h3>8.1 Registro, revisión y publicación del perfil</h3>
      <ul>
        <li>
          Los datos de tu registro deben ser verdaderos y tuyos. Antes de publicar un perfil revisamos los datos y,
          cuando la proporcionas, la cédula profesional en el Registro Nacional de Profesionistas.
        </li>
        <li>
          Esa revisión solo confirma que la cédula aparece a tu nombre en esa fecha. No certifica tu capacidad,
          especialidad, experiencia ni la calidad de tus servicios, y no es una recomendación de LexyonDigital.
        </li>
        <li>
          Podemos no publicar, pausar o retirar un perfil cuando no podamos verificar sus datos, cuando contenga
          información falsa o engañosa, ante quejas fundadas de usuarios, o cuando incumpla estos términos. Si
          rechazamos tu registro te avisamos por correo y puedes volver a registrarte pasados 90 días.
        </li>
        <li>
          Eres responsable de lo que publicas en tu perfil (descripción, especialidades, fotografía o logo y sitio
          web): debe ser verdadero, no prometer resultados (por ejemplo, garantizar que se ganará un juicio o que no
          habrá multas) y respetar las normas de tu profesión. Tu fotografía o el logo de tu despacho se publica al
          guardarlo si cumple los requisitos técnicos; después lo revisamos y, si no cumple con los requisitos de
          imagen, lo quitamos y te avisamos por correo los motivos.
        </li>
        <li>
          El orden en que aparecen los perfiles puede tomar en cuenta la ubicación, la especialidad, qué tan completo
          está el perfil y los perfiles destacados. Ese orden no es una recomendación.
        </li>
      </ul>
      <h3>8.2 Solicitudes del público</h3>
      <p>
        Cuando una persona te escribe desde tu perfil, te enviamos sus datos y su mensaje por correo y a tu panel.
        Úsalos solo para atender esa solicitud, conforme a la ley y al{" "}
        <a href="/privacidad">Aviso de Privacidad</a>: no los vendas, no los compartas ni los uses para otros fines.
      </p>
      <h3 id="relacion">8.3 LexyonDigital solo pone en contacto</h3>
      <p>
        El directorio es un medio para que el público encuentre profesionales y les escriba. La relación de servicio es
        únicamente entre el profesional y quien lo contrata:
      </p>
      <ul>
        <li>
          LexyonDigital no presta servicios legales, contables ni de salud, no da asesoría ni opiniones sobre asuntos, no
          es parte del acuerdo entre el profesional y quien lo contacta, no fija ni cobra honorarios y no recibe pagos por
          esos servicios.
        </li>
        <li>
          Los profesionales del directorio son independientes: no son empleados, socios, agentes ni representantes de
          LexyonDigital, y actúan bajo su propia responsabilidad profesional.
        </li>
        <li>
          LexyonDigital no garantiza ni responde por la calidad, la oportunidad o el resultado de los servicios, por los
          honorarios, por los daños o perjuicios que se causen en la atención, ni por lo que el profesional diga, prometa o
          deje de hacer. Cualquier reclamación sobre el servicio se dirige al profesional y, en su caso, a las autoridades
          o colegios de su profesión (por ejemplo, Profeco o, en salud, la CONAMED).
        </li>
        <li>
          La etiqueta &ldquo;Cédula verificada&rdquo;, el orden de los perfiles y las calificaciones del público no son una
          recomendación ni una garantía de LexyonDigital.
        </li>
        <li>
          Si buscas un profesional, la elección es tuya: te recomendamos confirmar su cédula y pedirle por escrito su
          propuesta de servicios y honorarios antes de contratarlo.
        </li>
        <li>
          Si recibimos una queja fundada sobre un profesional podemos pausar o retirar su perfil (ver 8.1) y colaborar con
          las autoridades que lo soliciten. Nada de lo anterior limita los derechos que te da la ley frente a LexyonDigital
          por sus propios servicios (el directorio y la plataforma).
        </li>
      </ul>
      <h3>8.4 Panel gratuito (plan Directorio) y baja</h3>
      <p>
        Al registrarte en el directorio te creamos un panel gratuito en la plataforma para ver tus solicitudes, editar
        tu perfil y llevar hasta 50 contactos. El plan Directorio no vence; podemos modificarlo o terminarlo con al
        menos 30 días de aviso. Puedes pedir la baja de tu perfil en cualquier momento escribiendo a{" "}
        <a href="mailto:abogados@lexyondigital.com.mx">abogados@lexyondigital.com.mx</a>,{" "}
        <a href="mailto:contadores@lexyondigital.com.mx">contadores@lexyondigital.com.mx</a> o{" "}
        <a href="mailto:contacto@lexyondigital.com.mx">contacto@lexyondigital.com.mx</a> (salud): lo retiramos del
        público de inmediato y borramos tu fotografía.
      </p>
      <h3 id="expediente-clinico">8.5 Expediente clínico (LexyonSalud)</h3>
      <ul>
        <li>
          Los planes de LexyonSalud incluyen un expediente clínico organizado según la NOM-004-SSA3-2012 (Esencial en
          adelante), cartas de consentimiento informado (Profesional en adelante) y bitácora de accesos (Empresarial y A
          medida). Es una herramienta de registro: no diagnostica, no prescribe ni sustituye tu criterio profesional.
        </li>
        <li>
          LexyonDigital no cuenta por ahora con certificación del sistema como expediente clínico electrónico conforme a
          la NOM-024-SSA3-2012. Si tu institución o tu práctica la exigen, verifica que esta herramienta sea suficiente
          para tu caso.
        </li>
        <li>
          Tú eres responsable del contenido del expediente, de su veracidad, de la confidencialidad de la información de
          tus pacientes, de obtener su consentimiento y de conservar el expediente al menos 5 años desde el último acto,
          como lo pide la norma. LexyonDigital lo guarda como encargado del tratamiento (ver el{" "}
          <Link href="/salud/privacidad/profesionales">Aviso de privacidad profesionales de LexyonSalud</Link>).
        </li>
        <li>
          Las notas firmadas no se pueden modificar ni borrar; las correcciones se agregan como nota de aclaración. La
          firma de las notas es una firma electrónica simple, no una firma electrónica avanzada.
        </li>
        <li>
          Si cancelas tu plan, descarga o imprime los expedientes que debas conservar antes de que se elimine la cuenta
          (30 días después de la cancelación): al eliminarse, los expedientes se borran y no se pueden recuperar.
        </li>
      </ul>

      <h3 id="resenas">8.6 Calificaciones y comentarios</h3>
      <p>
        Cualquier persona puede calificar de 1 a 5 estrellas a un profesional del directorio y dejarle un comentario. Para enviarla da
        su nombre, apellido, teléfono y correo, que solo usa LexyonDigital para validar la reseña; en el sitio y para el profesional
        solo se muestra su nombre (ver el aviso de privacidad clientes de cada directorio).
      </p>
      <ul>
        <li>
          La reseña debe ser sobre una atención que recibiste de ese profesional, verdadera y escrita por ti. Solo se permite una por
          correo para cada profesional.
        </li>
        <li>
          No publicamos reseñas con insultos, amenazas, lenguaje discriminatorio, datos personales (tuyos o de otras personas), detalles
          de un asunto o de tu salud, publicidad, enlaces, ni reseñas falsas, pagadas o escritas por el propio profesional o alguien
          de su despacho o consultorio.
        </li>
        <li>
          El equipo revisa cada reseña antes de publicarla. Publicar una reseña no significa que LexyonDigital confirme lo que dice:
          son opiniones de quien las escribe y quien las escribe responde por ellas. Una buena o mala calificación no cambia que
          LexyonDigital no es parte del servicio ni responde por él (ver 8.3).
        </li>
        <li>
          <strong>LexyonDigital se reserva el derecho de no publicar, ocultar o eliminar</strong>, en cualquier momento y sin previo
          aviso, cualquier reseña que a su juicio sea falsa o no venga de una atención real; que acuse al profesional de hechos
          (delitos, fraudes, faltas a su ética profesional) sin que exista una resolución de autoridad que los confirme; que dañe su
          honor o reputación con información engañosa; que busque presionarlo o extorsionarlo (por ejemplo, a cambio de un
          descuento o de quitarla); que venga de un competidor, de la contraparte en un asunto o de alguien con un conflicto de
          interés; que forme parte de un envío masivo o coordinado; o que deba retirarse por orden de autoridad.
        </li>
        <li>
          Para revisar una reseña podemos contactar a quien la escribió por teléfono o correo y pedirle que confirme la atención que
          recibió; si no responde en 10 días hábiles, podemos retirarla. Una reseña no se quita solo por ser negativa: si es
          verdadera y cumple estas reglas, se queda publicada.
        </li>
        <li>
          Los profesionales no pueden pagar para quitar reseñas ni para mejorar su calificación. Si eres profesional y crees que una
          reseña no cumple estas reglas, escríbenos al correo de tu directorio y la revisamos; mientras tanto podemos ocultarla.
        </li>
        <li>Puedes pedir que borremos tu reseña en cualquier momento.</li>
      </ul>

      <h2 id="despacho">9. Planes Despacho Pro y Despacho IA</h2>
      <p>
        Los planes Despacho (Despacho Pro y Despacho IA) incluyen herramientas para despachos jurídicos (expedientes, actuaciones, audiencias y
        términos con alertas, documentos, plantillas de contratos y honorarios) y contables (clientes fiscales,
        obligaciones, calendario con acuses e igualas), con recordatorios automáticos por WhatsApp a tus clientes
        (audiencias y términos, o declaraciones e igualas). Despacho IA agrega un agente que responde a tus clientes
        por WhatsApp cómo van sus asuntos y resúmenes de expedientes con inteligencia artificial.
      </p>
      <p>
        El plan Esencial de un abogado incluye Expedientes y el de un contador incluye Contable, sin costo adicional,
        con alertas dentro de la plataforma y por correo; los recordatorios por WhatsApp a tus clientes, el agente y
        los resúmenes con inteligencia artificial son de los planes Despacho. Lo dispuesto en esta sección (9.1 en
        adelante) aplica también a esas herramientas en el plan Esencial.
      </p>
      <h3>9.1 Son herramientas de apoyo</h3>
      <p>
        El cálculo de plazos, las alertas, el calendario de obligaciones fiscales y los recordatorios son una ayuda y
        no sustituyen tu revisión profesional. Eres responsable de verificar fechas, términos, vencimientos y
        obligaciones en sus fuentes (acuerdos y notificaciones, el Diario Oficial de la Federación, el SAT y demás
        autoridades) y de cumplirlos. LexyonDigital no responde por términos vencidos, multas, recargos u otros
        perjuicios causados por datos capturados de forma incorrecta o incompleta, por alertas o recordatorios que no
        lleguen (por ejemplo, por fallas de correo, de WhatsApp o de otros proveedores) o por no revisar la
        información.
      </p>
      <h3>9.2 Datos de tus clientes y secreto profesional</h3>
      <p>
        Tú eres el responsable de los datos personales de tus clientes y de las demás personas que registres
        (contrapartes, testigos, trabajadores, etc.), incluidos datos financieros o sensibles: debes contar con tu
        propio aviso de privacidad y con el fundamento para tratarlos. LexyonDigital actúa como encargado: trata esa
        información solo para prestarte el servicio, no la usa para fines propios ni la vende, la protege con medidas
        de seguridad y guarda confidencialidad sobre ella. Nuestro personal solo accede a ella cuando es necesario para
        darte soporte, por seguridad o por mandato de una autoridad competente. El secreto profesional frente a tus
        clientes te corresponde a ti.
      </p>
      <h3>9.3 Lo que ven tus clientes</h3>
      <p>
        El agente de Despacho IA y los avisos «Cómo va tu asunto» solo comparten información de los expedientes y
        clientes que marcaste para compartir, y solo con el contacto que vinculaste a ellos. Eres responsable de
        vincular el contacto correcto y de lo que escribes como estado para el cliente. Los recordatorios por WhatsApp
        se envían con plantillas aprobadas por Meta, cuyo costo cubres según la sección 5, y solo a clientes que
        aceptaron recibirlos (sección 7).
      </p>

      <h3 id="documentos">9.4 Documentos, espacio y Google Drive</h3>
      <p>
        Los documentos de tus expedientes (y los acuses de Contable) se guardan, a tu elección, en LexyonDigital o en
        tu propia cuenta de Google Drive. En LexyonDigital cada plan incluye un espacio (por ejemplo, 5 GB en
        Esencial) que puedes ampliar con extras mensuales; al llenarse, no se pueden subir más documentos hasta que
        liberes espacio, amplíes o cambies a Google Drive. Si eliges Google Drive, la plataforma solo puede ver y
        manejar los archivos y carpetas que ella misma crea ahí (carpeta «LexyonDigital»), los archivos son tuyos y
        no cuentan contra tu espacio, y si los borras o los mueves desde Drive dejarán de estar disponibles en la
        plataforma. Al borrar un expediente se borran sus documentos y análisis; los que están en Drive se mandan a
        tu papelera de Drive. Registramos quién ve, descarga y analiza cada documento. Tú eres el responsable de
        los documentos y de los datos que contienen, y LexyonDigital actúa como encargado (sección 9.2).
      </p>

      <h2 id="ia">10. Uso de inteligencia artificial</h2>
      <p>
        Varias funciones usan inteligencia artificial: el agente de WhatsApp y de voz, los resúmenes de expedientes,
        el análisis de documentos, la generación de contenido y las sugerencias de texto. Al usarlas aceptas lo siguiente:
      </p>
      <ul>
        <li>
          <strong>La IA puede equivocarse.</strong> Puede dar información inexacta, incompleta o desactualizada.
          Revisa lo que genera antes de usarlo o enviarlo, sobre todo en temas legales, fiscales, médicos o
          financieros.
        </li>
        <li>
          <strong>No es asesoría.</strong> Las respuestas y los textos que genera la IA no son asesoría legal,
          contable, fiscal ni de ningún otro tipo, ni de LexyonDigital ni del profesional, mientras el profesional no
          los revise y los haga suyos. Configura tu agente para no opinar sobre casos concretos y para pasar la
          conversación a una persona cuando haga falta.
        </li>
        <li>
          <strong>Transparencia.</strong> No configures el agente para hacerse pasar por una persona: si alguien
          pregunta, debe decir que es un asistente virtual.
        </li>
        <li>
          <strong>Tú decides.</strong> La IA no toma decisiones con efectos jurídicos sobre nadie. Lo que se envía a
          tus contactos desde tu cuenta es responsabilidad tuya.
        </li>
        <li>
          <strong>Proveedores.</strong> Para generar cada respuesta, el contenido necesario se envía a proveedores de
          inteligencia artificial (como OpenAI, Anthropic o Google), que lo tratan como encargados conforme al{" "}
          <a href="/privacidad">Aviso de Privacidad</a>.
        </li>
        <li>
          <strong>Análisis de documentos.</strong> Al analizar un documento con IA o hacer una pregunta sobre él, su
          contenido (y, si está escaneado, las imágenes de sus páginas) se envía a proveedores de inteligencia
          artificial que operan en los Estados Unidos (OpenAI y Anthropic), que no usan esos datos para entrenar sus
          modelos y los tratan como encargados. Tú, como profesional, eres el responsable de esos datos frente a tus
          clientes y decides qué documentos analizar; LexyonDigital actúa como encargado. El análisis es un apoyo:
          puede omitir o malinterpretar información, los artículos y criterios que cite deben verificarse en su
          fuente y los plazos que sugiera los calcula el calendario de la plataforma a partir de las fechas que tú
          confirmes. Cada análisis gasta créditos de tu plan (sección 6).
        </li>
      </ul>

      <h3 id="analisis-guia">10.1 El análisis de documentos es solo una guía: revisa siempre la fuente original</h3>
      <p>
        El análisis de documentos con IA (resúmenes, puntos clave, riesgos, sugerencias, fundamentos citados, fechas,
        términos y respuestas a preguntas) es <strong>únicamente una guía de apoyo</strong> para el trabajo del
        profesional. No es asesoría legal, no sustituye la lectura del documento ni el criterio profesional, y no
        garantiza que las leyes, artículos, tesis o jurisprudencias que mencione estén vigentes, sean aplicables al
        caso o estén citados correctamente. Por eso, al usarlo:
      </p>
      <ul>
        <li>
          <strong>Revisa el documento original</strong> completo; el análisis puede omitir o malinterpretar
          información, sobre todo en escaneos poco legibles.
        </li>
        <li>
          <strong>Verifica cada fundamento en la fuente oficial vigente</strong>: el Diario Oficial de la Federación,
          la página de leyes de la Cámara de Diputados, el periódico oficial o el congreso del estado que corresponda y
          el Semanario Judicial de la Federación, incluida la fecha de la última reforma.
        </li>
        <li>
          <strong>Confirma fechas, términos y plazos</strong> con la notificación, la ley aplicable y el calendario de
          días inhábiles del órgano jurisdiccional.
        </li>
        <li>
          <strong>La responsabilidad profesional es tuya.</strong> Lo que decidas, presentes, firmes o comuniques a tus
          clientes con base en el análisis es responsabilidad del abogado o despacho que lo usa. LexyonDigital no
          responde por escritos, estrategias, términos vencidos ni otros perjuicios derivados de usar el análisis sin
          esa revisión.
        </li>
      </ul>
      <p>
        Antes de usar el análisis por primera vez (y cada vez que cambie este aviso) la plataforma te pide aceptarlo
        con una casilla, y cada vez que lo abres te lo recuerda. Guardamos constancia de esa aceptación (quién, qué
        versión, fecha, hora y desde dónde) y de las aceptaciones de estos Términos y del Aviso de Privacidad al
        registrarte. Puedes leer el aviso completo en el{" "}
        <Link href="/descargo-de-responsabilidad">Descargo de responsabilidad</Link>.
      </p>

      <h2>11. Propiedad intelectual</h2>
      <p>
        LexyonDigital conserva todos los derechos sobre la plataforma, su software y su marca. El contenido
        que generes a través de la plataforma (texto, imágenes, video) con tus propios insumos es tuyo,
        sujeto a los términos de licencia del proveedor de inteligencia artificial subyacente que lo generó.
        Los datos de tu negocio y de tus contactos siguen siendo tuyos; LexyonDigital los trata únicamente
        para prestarte el servicio, conforme a nuestro <a href="/privacidad">Aviso de Privacidad</a>. En las
        páginas web, el diseño, el código y las plantillas son de LexyonDigital y los usas mientras esté vigente
        tu plan o su renovación; el dominio y el contenido que nos entregas son tuyos (sección 4.1).
      </p>

      <h2>12. Disponibilidad del servicio y proveedores externos</h2>
      <p>
        Hacemos un esfuerzo razonable por mantener la plataforma disponible, pero no garantizamos un
        funcionamiento ininterrumpido o libre de errores. El servicio depende de proveedores externos (Meta,
        OpenAI, Anthropic, Google, Retell, Twilio, Stripe, entre otros); una interrupción o cambio en esos proveedores
        puede afectar la disponibilidad de ciertas funciones y está fuera de nuestro control directo.
      </p>

      <h2>13. Limitación de responsabilidad</h2>
      <p>
        En la máxima medida permitida por la ley aplicable, LexyonDigital no será responsable por daños
        indirectos, incidentales o consecuentes derivados del uso o la imposibilidad de uso de la plataforma,
        incluyendo pérdida de ingresos o de oportunidades de negocio, salvo en los casos en que la ley no
        permita limitar dicha responsabilidad. Esta sección no limita nuestra responsabilidad por dolo o
        negligencia que nos sean imputables, ni los derechos que te otorga la Ley Federal de Protección al
        Consumidor. Lo previsto en las secciones 9.1, 10 y 10.1 sobre herramientas de apoyo e inteligencia
        artificial forma parte de esta limitación.
      </p>

      <h2>14. Cancelación y eliminación de datos</h2>
      <p>
        Puedes cancelar tu cuenta en cualquier momento. Tras la cancelación, tus datos y los de tus contactos
        asociados a la cuenta se eliminan de forma automática a los 30 días, conforme se describe en nuestro{" "}
        <a href="/privacidad">Aviso de Privacidad</a>. Podemos suspender o cancelar tu cuenta si incumples
        estos términos, incluyendo el uso indebido del canal de WhatsApp descrito en la sección 7. Si quieres
        conocer más acerca de cómo solicitar la eliminación de tus datos, da clic en el siguiente enlace:{" "}
        <a href="https://app.lexyondigital.com.mx/eliminacion-de-datos" target="_blank" rel="noreferrer">
          Instrucciones de eliminación de datos
        </a>
        .
      </p>

      <h2>15. Ley aplicable y jurisdicción</h2>
      <p>
        Estos términos se rigen por las leyes de los Estados Unidos Mexicanos. Antes de cualquier trámite, te
        pedimos escribirnos a <a href="mailto:contacto@lexyondigital.com.mx">contacto@lexyondigital.com.mx</a>:
        respondemos tu queja en un máximo de 5 días hábiles. Si eres consumidor, puedes acudir en cualquier
        momento a la Procuraduría Federal del Consumidor (Profeco), que es competente en la vía administrativa
        para resolver cualquier controversia. En la vía judicial, las partes se someten a los tribunales
        competentes de Mérida, Yucatán, sin perjuicio de los derechos que la ley otorga al consumidor.
      </p>

      <h2>16. Modificaciones a estos términos</h2>
      <p>
        Podemos actualizar estos Términos y Condiciones. Publicaremos los cambios en esta misma página con la
        fecha de última actualización y, si el cambio afecta tus derechos, tus obligaciones o el precio, te
        avisaremos por correo y dentro de la plataforma con al menos 30 días naturales de anticipación. Si no estás
        de acuerdo, puedes cancelar antes de que el cambio aplique, sin penalización. Los cambios no se aplican a
        periodos ni servicios ya pagados.
      </p>

      <h2>17. Contacto</h2>
      <p>
        <strong>CONSULTINGOLD S.A.S. DE C.V.</strong>, RFC CON260325H62, con domicilio en Calle 127 número 624,
        Fraccionamiento Los Héroes, Mérida, Yucatán, C.P. 97306. Dudas, aclaraciones, quejas y cancelaciones:{" "}
        <a href="mailto:contacto@lexyondigital.com.mx">contacto@lexyondigital.com.mx</a> o por WhatsApp al +52 1 922
        155 9728.
      </p>
    </LegalLayout>
  );
}
