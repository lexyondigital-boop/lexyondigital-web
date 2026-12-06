# Traspaso: sitio web de LexyonDigital

El documento completo de traspaso (reglas de trabajo con el dueño, estado,
decisiones y pendientes) está en el repositorio de la plataforma:
`lexyondigital-boop/lexyondigital-saas`, archivo `docs/traspaso.md`. Léelo
antes de cambiar nada.

Lo esencial para este repositorio:

- Todo en español. Nada sale a producción sin un OK explícito del dueño en ese
  momento («publica», «dale», «adelante»): cada push a `main` se despliega solo
  al VPS de Hostinger. Antes de pedir el OK, manda capturas.
- Trabaja en la rama de la sesión; la rama `ccr-8c433932-l609tb` tiene el
  commit `3403d0a` (precios de abogados y contadores con Esencial y Despacho
  Pro) **sin publicar**: sale junto con la configuración final de planes de la
  plataforma.
- Precios de abogados y contadores (IVA incluido): Directorio gratis, Esencial
  $289, Despacho Pro $449, Despacho IA $899. Están en
  `src/components/directorio/Precios.tsx` y en los Términos
  (`src/app/(site)/terminos/page.tsx`, secciones 4, 8, 9 y 10); si cambian en
  la plataforma, cámbialos aquí también.
- El dominio no se ve desde el entorno de la nube (el proxy lo bloquea): para
  revisar el sitio en vivo se usó un servicio externo de lectura de páginas.
