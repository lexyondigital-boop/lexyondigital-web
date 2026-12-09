# Traspaso: sitio web de LexyonDigital

El documento completo de traspaso (reglas de trabajo con el dueño, estado,
decisiones y pendientes) está en el repositorio de la plataforma:
`lexyondigital-boop/lexyondigital-saas`, archivo `docs/traspaso.md`. Léelo
antes de cambiar nada.

Lo esencial para este repositorio:

- Todo en español. Nada sale a producción sin un OK explícito del dueño en ese
  momento («publica», «dale», «adelante»): cada push a `main` se despliega solo
  al VPS de Hostinger. Antes de pedir el OK, manda capturas.
- Trabaja en la rama de la sesión y sube a `main` solo con el OK.
- **Páginas web** (publicado el 9 de diciembre de 2026): landing
  `/servicios/paginas-web-seo` con 3 planes + Cotizar (`src/lib/landing-paginas-web.ts`):
  Landing Express $1,599 o 12 pagos de $199 (renovación $790 al año), Landing
  Todo en uno $5,799 o $499 al mes, Sitio Negocio Todo en uno $8,990 o $779 al
  mes (segundo año $289 al mes, o solo dominio y hosting $790 al año). Entrega
  en máximo 10 días hábiles. Promoción de dominio y Google Analytics sin costo
  hasta el 31 de enero de 2027 (`PROMO_VIGENCIA`): al vencer, quitarla de la
  landing y de los Términos 4.1. Botón Cotizar abre el WhatsApp. Los Términos
  4.1 y 5 y `/precios` dicen que Meta cobra también las respuestas después de
  las 1,000 gratis al mes.
- Precios de abogados y contadores (IVA incluido): Directorio gratis, Esencial
  $289, Despacho Pro $449, Despacho IA $899. Están en
  `src/components/directorio/Precios.tsx` y en los Términos
  (`src/app/(site)/terminos/page.tsx`, secciones 4, 8, 9 y 10); si cambian en
  la plataforma, cámbialos aquí también.
- El dominio no se ve desde el entorno de la nube (el proxy lo bloquea): para
  revisar el sitio en vivo se usó un servicio externo de lectura de páginas.
