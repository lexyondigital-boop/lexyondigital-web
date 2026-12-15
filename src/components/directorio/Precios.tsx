import Link from "next/link";
import type { Metadata } from "next";
import { metadataPagina } from "@/lib/metadata-pagina";
import { CONFIG_DIRECTORIO, type TipoDirectorio } from "@/lib/directorio";
import { pesos, PAQUETES } from "@/lib/planes";
import { columnasQueIncluye, comparativaDirectorio } from "@/lib/planes-directorio";
import { TablaQueIncluye } from "@/components/TablaQueIncluye";

// /abogados/precios, /contadores/precios y /salud/precios: qué cuesta buscar
// (nada) y los planes para el profesional (Despacho para abogados y
// contadores; Esencial, Profesional y Empresarial con expediente clínico
// para salud). El perfil siempre es gratis; elegir un plan de
// pago manda al registro con ese plan pegado en el link (?plan=), que activa
// su prueba de 7 días desde que nace la cuenta (ver registrarPerfil en
// lexyondigital-saas). Se contrata de verdad después, desde Mi plan.

const TARJETA = "rounded-2xl border border-[var(--color-borde)] bg-[var(--color-tarjeta)] p-6";
const BOTON_ACCION = "inline-block rounded-full px-6 py-3 text-center text-sm font-semibold transition-opacity hover:opacity-90";
const BOTON_SECUNDARIO =
  "inline-block rounded-full border border-[var(--color-borde)] px-6 py-3 text-center text-sm font-semibold text-[var(--color-texto)] hover:border-[var(--color-marca)]";

function Palomita() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="mt-0.5 shrink-0" style={{ color: "var(--color-marca)" }}>
      <path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Lista({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[var(--color-texto-mute)]">
      {items.map((t) => (
        <li key={t} className="flex gap-2.5">
          <Palomita />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

function preguntas(tipo: TipoDirectorio) {
  const c = CONFIG_DIRECTORIO[tipo];
  return [
    {
      p: "¿Cobran comisión?",
      r: `No. ${c.marca} no cobra comisión al cliente ni al ${c.singular} por la ${tipo === "salud" ? "consulta" : "asesoría"}. Los honorarios se acuerdan y se pagan directamente con el profesional.`,
    },
    {
      p: "¿Cómo revisan la cédula profesional?",
      r: `Antes de publicar un perfil revisamos la cédula en el Registro Nacional de Profesionistas de la SEP. Cuando coincide con el nombre del ${c.singular}, el perfil muestra la etiqueta "Cédula verificada".`,
    },
    {
      p: "¿Puedo cancelar?",
      r: `El perfil en el directorio es gratis y no tiene plazo forzoso: puedes pedir que lo demos de baja cuando quieras. Los planes ${tipo === "salud" ? "" : "Despacho "}se contratan mes a mes o por año desde Mi plan, y los cancelas cuando quieras.`,
    },
    ...(tipo === "salud"
      ? [
          {
            p: "¿El expediente clínico está certificado?",
            r: "Todavía no. Está organizado según la estructura de la NOM-004-SSA3-2012: ficha de identificación, historia clínica, notas de evolución, interconsulta, referencia y alta, recetas con tus datos y cédula, y consentimiento informado (desde Profesional). Las notas no se pueden modificar: las correcciones van en una nota de aclaración. Aún no cuenta con certificación como sistema de expediente clínico electrónico (NOM-024-SSA3-2012) ni con firma electrónica avanzada: las notas se firman con firma electrónica simple. Tú eres responsable del expediente y de conservarlo al menos 5 años.",
          },
        ]
      : []),
  ];
}

export function metadataPrecios(tipo: TipoDirectorio): Metadata {
  const c = CONFIG_DIRECTORIO[tipo];
  return metadataPagina({
    titulo: `Precios — ${c.marca}`,
    descripcion: `Buscar ${c.singular} en ${c.marca} es gratis y sin comisión: los honorarios los acuerdas con el profesional. Para ${c.plural}: perfil gratis en el directorio y ${tipo === "salud" ? "planes con expediente clínico" : "planes Despacho"}.`,
    ruta: `${c.ruta}/precios`,
  });
}

export function PaginaPrecios({ tipo }: { tipo: TipoDirectorio }) {
  const c = CONFIG_DIRECTORIO[tipo];
  const faq = preguntas(tipo);

  const legal = tipo === "legal";
  // Esencial es el mismo plan que se vende en /precios (la plataforma): el
  // precio sale de ahí (PAQUETES) para que nunca se desalinee, pero la
  // lista de funciones se queda corta a propósito -- es la versión resumida
  // para esta tarjeta, no la lista completa de /precios (esa es mucho más
  // larga y desbalancea la altura de las cuatro tarjetas en escritorio).
  const esencial = PAQUETES.find((p) => p.clave === "esencial")!;
  const profesional = PAQUETES.find((p) => p.clave === "profesional")!;
  const empresarial = PAQUETES.find((p) => p.clave === "empresarial")!;
  const planesSalud = [
    {
      clave: "esencial",
      nombre: esencial.nombre,
      precio: pesos(esencial.mensual),
      anual: `${pesos(esencial.anual)} al año`,
      texto: "Para el consultorio que atiende y agenda por WhatsApp y lleva sus expedientes en orden.",
      items: [
        "Todo lo del plan Directorio",
        "Expediente clínico según la NOM-004: historia clínica, notas de evolución y recetas",
        "Notas firmadas que no se pueden modificar y resguardo de 5 años",
        "Agenda de citas con recordatorios",
        "Asistente con IA en WhatsApp (300 créditos de IA al mes)",
        "1 usuario y 300 contactos",
      ],
    },
    {
      clave: "profesional",
      nombre: profesional.nombre,
      precio: pesos(profesional.mensual),
      anual: `${pesos(profesional.anual)} al año`,
      texto: "Para el consultorio con asistente o varios profesionales.",
      items: [
        "Todo lo de Esencial",
        "Cartas de consentimiento informado con firma del paciente",
        "Agenda con 3 profesionales",
        "Campañas por WhatsApp y correo",
        "Asistente con IA (500 créditos de IA al mes)",
        "3 usuarios y 1,000 contactos",
      ],
    },
    {
      clave: "empresarial",
      nombre: empresarial.nombre,
      precio: pesos(empresarial.mensual),
      anual: `${pesos(empresarial.anual)} al año`,
      texto: "Para la clínica con equipo, varias agendas y control de accesos.",
      items: [
        "Todo lo de Profesional",
        "Bitácora de quién vio, imprimió o agregó notas a cada expediente",
        "Agenda con 20 profesionales",
        "Asistente con modelo avanzado de IA (5,000 créditos de IA al mes)",
        "Contenido con IA y anuncios de Meta",
        "10 usuarios y 2,500 contactos",
      ],
    },
  ];
  const planesDespacho = [
    {
      clave: "esencial",
      nombre: esencial.nombre,
      precio: pesos(esencial.mensual),
      anual: `${pesos(esencial.anual)} al año`,
      texto: "Para atender por WhatsApp y agendar consultas sin perder ningún mensaje.",
      items: [
        "Todo lo del plan Directorio",
        legal ? "Expedientes, audiencias y términos con alertas por campanita y correo" : "Clientes fiscales, declaraciones e igualas con alertas por campanita y correo",
        "WhatsApp conectado al CRM",
        "Asistente con IA (300 créditos de IA al mes)",
        "Agenda de citas con reservas desde tu página",
        "Pipeline de ventas",
        "1 usuario y 300 contactos",
      ],
    },
    {
      clave: "despacho",
      nombre: "Despacho Pro",
      precio: "$449",
      anual: "$5,119 al año",
      texto: "Para atender las solicitudes del directorio y llevar tu despacho en la plataforma.",
      items: [
        "Todo lo del plan Directorio",
        legal ? "Expedientes, audiencias y términos con alertas" : "Clientes fiscales, declaraciones e igualas",
        legal ? "Recordatorios por WhatsApp de sus audiencias" : "Recordatorios por WhatsApp de declaraciones e iguala",
        "Las solicitudes entran a tu CRM",
        "Asistente con IA (500 créditos de IA al mes)",
        "Agenda de citas con reservas desde tu página",
        "Pipeline y campañas por WhatsApp y correo",
        "3 usuarios y 1,000 contactos",
      ],
    },
    {
      clave: "despacho_ia",
      nombre: "Despacho IA",
      precio: "$899",
      anual: "$10,249 al año",
      texto: "Para que nadie se quede sin respuesta, aunque estés en audiencia o fuera de horario.",
      items: [
        "Todo lo del plan Despacho Pro",
        "Asistente con IA que responde a tus clientes las 24 horas (1,500 créditos de IA al mes)",
        legal ? "Le dice a cada cliente cómo va su expediente y cuándo es su audiencia" : "Le dice a cada cliente cómo van sus declaraciones y su iguala",
        ...(legal ? ["Resumen con IA de cada expediente"] : []),
        "Modelo avanzado de IA (Qwen Plus o Terra)",
        "Contenido con IA, anuncios de Meta y agentes de voz",
        "5 usuarios y 2,500 contactos",
      ],
    },
  ];
  const planes = tipo === "salud" ? planesSalud : planesDespacho;

  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.map((f) => ({ "@type": "Question", name: f.p, acceptedAnswer: { "@type": "Answer", text: f.r } })),
          }).replace(/</g, "\\u003c"),
        }}
      />

      <h1 className="text-balance text-3xl font-bold leading-tight text-[var(--color-texto)] sm:text-5xl">Precios</h1>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--color-texto-mute)] sm:text-lg">
        Buscar {c.singular} no cuesta nada. Si eres {c.singular}, tu perfil en el directorio también es gratis.
      </p>

      {/* Clientes */}
      <h2 className="mt-14 text-xl font-semibold text-[var(--color-texto)] sm:text-2xl">Si buscas {c.singular}</h2>
      <div className={`${TARJETA} mt-5 md:flex md:items-start md:justify-between md:gap-10`}>
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[var(--color-texto-mute)]">Buscar {c.singular}</p>
          <p className="mt-1 text-4xl font-bold text-[var(--color-texto)]">Gratis</p>
          <Lista
            items={[
              `Busca por estado y especialidad sin registrarte ni pagar.`,
              `Te conectamos con ${c.plural} registrados, con cédula profesional revisada.`,
              ...(tipo === "salud" ? ["El directorio no atiende urgencias: si tu vida o la de alguien más está en riesgo, llama al 911."] : []),
              `Los honorarios de la ${tipo === "salud" ? "consulta" : "asesoría"} los define y los cobra cada ${c.singular}: los acuerdas directamente con el profesional.`,
              `${c.marca} no cobra comisión ni interviene en el pago.`,
            ]}
          />
        </div>
        <div className="mt-6 flex shrink-0 flex-col gap-3 md:mt-0 md:w-56">
          <Link href={c.ruta} className={BOTON_ACCION} style={{ background: "var(--color-accion)", color: "var(--color-accion-fg)" }}>
            Buscar {c.singular}
          </Link>
        </div>
      </div>

      {/* Profesionales */}
      {/* /registro → "Soy abogado / Soy contador" llega directo aquí. */}
      <h2 id="profesionales" className="mt-16 scroll-mt-24 text-xl font-semibold text-[var(--color-texto)] sm:text-2xl">
        Si eres {c.singular}
      </h2>
      <p className="mt-2 text-sm text-[var(--color-texto-mute)]">Precios en pesos mexicanos, IVA incluido.</p>
      <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <div className={`${TARJETA} flex flex-col`} style={{ borderColor: "var(--color-marca)" }}>
          <h3 className="text-lg font-semibold text-[var(--color-texto)]">Directorio</h3>
          <p className="mt-1 text-sm text-[var(--color-texto-mute)]">Para que los clientes te encuentren.</p>
          <p className="mt-5 text-4xl font-bold text-[var(--color-texto)]">Gratis</p>
          <p className="mt-1 text-sm text-[var(--color-texto-mute)]">Sin plazo forzoso</p>
          <Lista
            items={[
              "Perfil público con cédula verificada",
              `Las solicitudes de ${c.clientes} te llegan a tu correo`,
              "Panel con CRM de hasta 50 contactos",
              c.prueba,
            ]}
          />
          <div className="mt-auto pt-6">
            <Link
              href={`${c.ruta}/registro`}
              className={`${BOTON_ACCION} w-full`}
              style={{ background: "var(--color-accion)", color: "var(--color-accion-fg)" }}
            >
              Registrarme gratis
            </Link>
          </div>
        </div>

        {planes.map((pl) => (
          <div key={pl.nombre} className={`${TARJETA} flex flex-col`}>
            <h3 className="text-lg font-semibold text-[var(--color-texto)]">{pl.nombre}</h3>
            <p className="mt-1 text-sm text-[var(--color-texto-mute)]">{pl.texto}</p>
            <p className="mt-5 text-4xl font-bold text-[var(--color-texto)]">
              {pl.precio}
              <span className="text-base font-medium text-[var(--color-texto-mute)]"> /mes</span>
            </p>
            <p className="mt-1 text-sm text-[var(--color-texto-mute)]">o {pl.anual}</p>
            <Lista items={pl.items} />
            <div className="mt-auto pt-6">
              <Link href={`${c.ruta}/registro?plan=${pl.clave}`} className={`${BOTON_SECUNDARIO} w-full`}>
                {pl.clave === "esencial" ? "Probar 7 días gratis" : `Empezar con ${pl.nombre}`}
              </Link>
              <p className="mt-2 text-center text-xs text-[var(--color-texto-mute)]">
                {pl.clave === "esencial"
                  ? "Sin tarjeta. Lo contratas desde Mi plan antes de que termine la prueba."
                  : `Empiezas con 7 días gratis de Esencial y contratas ${pl.nombre} desde Mi plan.`}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Qué incluye cada plan: la misma tabla que /precios de negocios. */}
      <h2 className="mt-16 text-xl font-semibold text-[var(--color-texto)] sm:text-2xl">Qué incluye cada plan</h2>
      <TablaQueIncluye columnas={columnasQueIncluye(tipo)} grupos={comparativaDirectorio(tipo)} />

      {/* Preguntas */}
      <h2 className="mt-16 text-xl font-semibold text-[var(--color-texto)] sm:text-2xl">Preguntas frecuentes</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {faq.map((f) => (
          <div key={f.p} className={TARJETA}>
            <h3 className="font-semibold text-[var(--color-texto)]">{f.p}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-texto-mute)]">{f.r}</p>
          </div>
        ))}
      </div>

      <p className="mt-12 text-xs leading-relaxed text-[var(--color-texto-mute)]">
        Los {c.plural} del directorio son profesionales independientes. LexyonDigital revisa su cédula antes de publicar el perfil, pero no presta sus
        servicios ni responde por ellos.
      </p>
    </section>
  );
}
