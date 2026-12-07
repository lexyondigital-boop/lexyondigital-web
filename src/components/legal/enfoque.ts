import type { TipoDirectorio } from "@/lib/directorio";

// Lo que cambia entre los avisos de LexyonLegal, LexyonContable y
// LexyonSalud: el
// servicio, los riesgos propios de cada profesión y los sitios oficiales
// que enlazamos.
export const ENFOQUE: Record<
  TipoDirectorio,
  {
    linea: string;
    servicios: string;
    asesoria: string;
    secreto: string;
    ejemploMensaje: string;
    noEscribir: string;
    sitiosExternos: string;
    prospeccion: string;
    datosDeClientes: string;
    estadistica: string;
    // Solo salud: el mensaje puede tocar la salud de quien escribe (dato
    // sensible), así que el aviso de clientes lo dice y pide consentimiento
    // expreso en lugar de decir que no pedimos datos sensibles.
    sensibles?: string;
  }
> = {
  legal: {
    linea: "conectar a las personas con abogados de todo México",
    servicios: "servicios legales",
    asesoria: "asesoría legal",
    secreto: "secreto profesional del abogado",
    ejemploMensaje:
      'por ejemplo, "Necesito asesoría para un divorcio en Mérida". Los detalles de tu caso compártelos directamente con el abogado cuando te contacte.',
    noEscribir:
      "No incluyas en el mensaje copias de documentos, números de expediente, datos de otras personas involucradas (como la contraparte, menores de edad o testigos) ni información de salud, aunque tu asunto la involucre: compártela con el abogado una vez que te contacte. Nunca escribas contraseñas ni datos de tarjetas o cuentas bancarias.",
    sitiosExternos: "el Semanario Judicial de la Federación, el Diario Oficial de la Federación",
    prospeccion: "en su sitio web, en directorios de colegios y barras de abogados o en el Registro Nacional de Profesionistas",
    datosDeClientes:
      "Si guardas en la plataforma información de los asuntos de tus clientes (notas, documentos, conversaciones), recuerda que suele incluir datos de terceros y, a veces, datos sensibles: guárdala solo cuando la necesites para el asunto y con el cuidado que exige tu secreto profesional.",
    estadistica: "cuántos abogados hay por estado o cuántas solicitudes recibe cada especialidad",
  },
  contable: {
    linea: "conectar a las personas y negocios con contadores de todo México",
    servicios: "servicios contables ni fiscales",
    asesoria: "asesoría contable ni fiscal",
    secreto: "secreto profesional del contador",
    ejemploMensaje:
      'por ejemplo, "Necesito presentar mi declaración anual en el RESICO". Los detalles de tus ingresos o de tu negocio compártelos directamente con el contador cuando te contacte.',
    noEscribir:
      "No incluyas en el mensaje tu contraseña del SAT, tu e.firma (archivos .cer y .key) ni su contraseña, estados de cuenta, montos de ingresos ni datos de tarjetas o cuentas bancarias. Si el contador necesita acceso a tu información fiscal, acuérdalo directamente con él y por un medio seguro.",
    sitiosExternos: "el portal del SAT, el Diario Oficial de la Federación",
    prospeccion: "en su sitio web, en directorios de colegios de contadores o en el Registro Nacional de Profesionistas",
    datosDeClientes:
      "Si guardas en la plataforma información de tus clientes, no guardes en el CRM su contraseña del SAT, su e.firma ni su contraseña: esos datos dan acceso a su situación fiscal y deben quedar bajo tu resguardo directo. Los datos financieros y patrimoniales de tus clientes requieren su consentimiento expreso.",
    estadistica: "cuántos contadores hay por estado o cuántas solicitudes recibe cada especialidad",
  },
  salud: {
    linea: "conectar a las personas con profesionales de la salud de todo México",
    servicios: "servicios de salud",
    asesoria: "consulta, diagnóstico ni tratamiento",
    secreto: "secreto profesional y la confidencialidad del expediente clínico (NOM-004-SSA3-2012)",
    ejemploMensaje:
      'por ejemplo, "Quiero una consulta de control para mi hija de 5 años" o "Busco terapia en línea". Los detalles de tu salud compártelos directamente con el profesional en la consulta.',
    noEscribir:
      "No incluyas en el mensaje diagnósticos, resultados de estudios, medicamentos que tomas, fotografías ni datos de salud de otras personas. Si escribes por alguien más (un hijo o un familiar), pon solo lo indispensable para pedir la cita. Nunca escribas contraseñas ni datos de tarjetas o cuentas bancarias. Si es una urgencia, no uses el directorio: llama al 911.",
    sitiosExternos: "la Secretaría de Salud, la COFEPRIS, el Diario Oficial de la Federación",
    prospeccion: "en su sitio web, en directorios de colegios y asociaciones de profesionales de la salud o en el Registro Nacional de Profesionistas",
    datosDeClientes:
      "Lo que registres de tus pacientes (historia clínica, notas, recetas, consentimientos) son datos personales sensibles. Tú eres responsable de ellos y del expediente clínico conforme a la NOM-004-SSA3-2012: guárdalos solo para su atención, con su consentimiento expreso cuando la ley lo pida, y consérvalos al menos 5 años desde el último acto médico (sección «Expediente clínico» más abajo).",
    estadistica: "cuántos profesionales de la salud hay por estado o cuántas solicitudes recibe cada especialidad",
    sensibles:
      "El motivo por el que buscas a un profesional de la salud puede revelar algo de tu salud, que la ley considera un dato personal sensible (artículo 3, fracción VI, de la LFPDPPP). Por eso, al enviar tu solicitud nos das tu consentimiento expreso para hacérsela llegar al profesional que elegiste (artículo 9 de la LFPDPPP). Usamos ese mensaje solo para eso y para dar seguimiento a la solicitud; no lo usamos para publicidad ni para crear perfiles. No te pedimos datos financieros.",
  },
};
