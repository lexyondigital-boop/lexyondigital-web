import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/LegalLayout";
import { metadataPagina } from "@/lib/metadata-pagina";

export const metadata: Metadata = metadataPagina({
  titulo: "Descargo de responsabilidad — LexyonDigital",
  descripcion:
    "Alcance de la información y las herramientas de LexyonDigital: el análisis de documentos con IA es solo una guía, los directorios ponen en contacto con profesionales independientes y la fuente oficial siempre prevalece.",
  ruta: "/descargo-de-responsabilidad",
});

// Descargo de responsabilidad. Se enlaza desde los directorios (abogados,
// contadores y salud), el pie del sitio, los Términos (10.1) y el aviso que
// sale en la plataforma y la app al usar «Analizar con IA».
export default function DescargoPage() {
  return (
    <LegalLayout titulo="Descargo de responsabilidad" actualizado="21 de diciembre de 2026">
      <p>
        Este descargo explica el alcance de la información, los directorios y las herramientas de LexyonDigital
        (LexyonDigital, LexyonLegal, LexyonContable y LexyonSalud). Complementa los{" "}
        <Link href="/terminos">Términos y Condiciones</Link> y el <Link href="/privacidad">Aviso de Privacidad</Link>; si
        algo no coincide, prevalecen los Términos.
      </p>

      <h2>1. LexyonDigital no presta servicios legales, contables ni médicos</h2>
      <p>
        LexyonDigital es una plataforma de software. No somos un despacho, ni un despacho contable, ni un consultorio: no
        damos asesoría legal, fiscal, contable ni médica, no representamos a nadie ante autoridades y no cobramos
        honorarios profesionales. Nada de lo que publicamos en el sitio, el blog, la biblioteca, las redes sociales, los
        mensajes de nuestro asistente virtual o la plataforma es una opinión profesional sobre un caso concreto.
      </p>

      <h2 id="directorio">2. Directorios de profesionales</h2>
      <p>
        Los abogados, contadores y profesionales de la salud de los directorios son <strong>independientes</strong>.
        Revisamos su cédula profesional antes de publicar el perfil cuando así lo indica la etiqueta «Cédula
        verificada», pero no supervisamos su trabajo ni garantizamos su disponibilidad, su calidad o el resultado de un
        asunto. La relación, el alcance, los honorarios y la responsabilidad profesional son únicamente entre tú y el
        profesional que elijas (<Link href="/terminos#relacion">Términos, sección 8.3</Link>). Las calificaciones y los
        comentarios son opiniones de quienes los escriben.
      </p>

      <h2 id="analisis-ia">3. El análisis de documentos con inteligencia artificial es solo una guía</h2>
      <p>
        La plataforma permite a los abogados y despachos analizar con inteligencia artificial los documentos de sus
        expedientes: obtener un resumen, puntos clave con su página, riesgos, sugerencias, los fundamentos que el
        documento cita, fechas, términos y respuestas a preguntas. Ese análisis es{" "}
        <strong>únicamente una guía de apoyo para el profesional</strong>:
      </p>
      <ul>
        <li>
          <strong>La IA puede equivocarse.</strong> Puede omitir información, malinterpretar un escaneo, confundir
          partes o fechas, o mencionar artículos, tesis, jurisprudencias o plazos que no aplican, que fueron reformados o
          que no existen.
        </li>
        <li>
          <strong>No es asesoría legal</strong> ni sustituye la lectura del documento ni el criterio profesional.
        </li>
        <li>
          <strong>Revisa siempre el documento original</strong> completo antes de usar cualquier dato del análisis.
        </li>
        <li>
          <strong>Verifica cada fundamento en la fuente oficial vigente</strong>, incluida la fecha de su última
          reforma: el{" "}
          <a href="https://www.dof.gob.mx" target="_blank" rel="noopener noreferrer">
            Diario Oficial de la Federación
          </a>
          , la página de leyes de la{" "}
          <a href="https://www.diputados.gob.mx/LeyesBiblio/index.htm" target="_blank" rel="noopener noreferrer">
            Cámara de Diputados
          </a>
          , el periódico oficial o el congreso del estado que corresponda y el{" "}
          <a href="https://sjf2.scjn.gob.mx" target="_blank" rel="noopener noreferrer">
            Semanario Judicial de la Federación
          </a>
          .
        </li>
        <li>
          <strong>Confirma fechas, términos y plazos</strong> con la notificación, la ley aplicable y el calendario de
          días inhábiles del órgano jurisdiccional. El plazo que sugiere la plataforma se calcula con las fechas que tú
          confirmas y es solo una referencia.
        </li>
        <li>
          <strong>La responsabilidad profesional es del abogado o despacho que lo usa.</strong> Lo que se decida,
          presente, firme o comunique a un cliente con base en el análisis es responsabilidad de quien lo hace.
          LexyonDigital no responde por escritos, estrategias, términos vencidos ni otros perjuicios derivados de usar
          el análisis sin esa revisión.
        </li>
      </ul>
      <p>
        Antes de usar el análisis por primera vez, y cada vez que cambie este aviso, la plataforma pide aceptarlo con una
        casilla, y lo recuerda cada vez que se abre. Guardamos constancia de cada aceptación (usuario, versión del texto,
        fecha, hora y desde dónde se aceptó), igual que de la aceptación de los Términos y el Aviso de Privacidad al
        registrarse (<Link href="/terminos#analisis-guia">Términos, sección 10.1</Link>).
      </p>

      <h2>4. Otras herramientas de apoyo</h2>
      <p>
        Los cálculos de plazos, alertas, recordatorios, calendarios de obligaciones fiscales, resúmenes, plantillas de
        documentos y textos generados con IA son ayudas para tu trabajo y no sustituyen tu revisión. Revisa todo antes de
        usarlo o enviarlo a otra persona (<Link href="/terminos#despacho">Términos, sección 9.1</Link> y{" "}
        <Link href="/terminos#ia">sección 10</Link>).
      </p>

      <h2>5. Información publicada en el sitio</h2>
      <p>
        Los artículos, guías, calculadoras y demás contenidos del sitio son informativos y generales. Pueden no estar
        actualizados con la última reforma o no aplicar a tu situación. Antes de tomar una decisión, consulta la fuente
        oficial y a un profesional de tu confianza.
      </p>

      <h2>6. Enlaces a sitios de terceros</h2>
      <p>
        Los enlaces a fuentes oficiales y a otros sitios se dan por comodidad. No controlamos su contenido ni su
        disponibilidad, y la versión que publica la autoridad competente es siempre la que vale.
      </p>

      <h2>7. Contacto</h2>
      <p>
        Si encuentras un error o tienes dudas sobre este descargo, escríbenos a{" "}
        <a href="mailto:contacto@lexyondigital.com.mx">contacto@lexyondigital.com.mx</a>.
      </p>
    </LegalLayout>
  );
}
