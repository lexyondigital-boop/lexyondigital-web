import type { TipoDirectorio } from "@/lib/directorio";

// Lo que cambia entre los avisos de LexyonLegal y LexyonContable: el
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
};
