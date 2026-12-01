# Tarea para Codex — Cierre de la fase de perfil corporativo NEXARIS

## Objetivo

Revisar y dejar bien terminada la ampliación del sitio web de NEXARIS para que se presente como una compañía seria de soluciones digitales. La prioridad es completar y pulir las páginas Inicio, Nosotros y Contacto, manteniendo la identidad oficial, el contenido honesto, el diseño responsive y la accesibilidad.

## Antes de tocar código

1. Lee AGENTS.md, MASTER_PROMPT.md y project-memory/PROJECT_STATE.json.
2. Lee docs/website/COMPANY_PROFILE_CONTENT.md: es la base editorial para esta tarea.
3. Inspecciona git status, la rama actual y el contenido real de los archivos. Hay trabajo local sin publicar: consérvalo.
4. Revisa los ADR y las guías relevantes en docs/architecture, docs/decisions y docs/branding.
5. Inspecciona los cambios existentes en:
   - apps/web/app/page.tsx
   - apps/web/app/nosotros/page.tsx
   - apps/web/app/contacto/page.tsx
   - apps/web/components/contact-channels.tsx
   - apps/web/app/globals.css
   - tests/e2e/site.spec.ts
   - .env.example
6. No asumas que este documento sustituye el estado real del código. Si una mejora ya está implementada, verifícala y no la dupliques.

## Requisitos de producto

### A. Página Nosotros

Debe explicar, con profundidad y buena narrativa:
- Qué es NEXARIS.
- Qué problema busca ayudar a resolver.
- Su propuesta de valor.
- Misión y visión (son propuestas editoriales que deberán quedar fáciles de editar).
- Las seis áreas de servicio existentes.
- A qué tipo de organizaciones y equipos se dirige.
- Principios de trabajo.
- Proceso de seis etapas.
- Presentación colectiva del equipo fundador de dos personas.

La página debe sentirse corporativa, editorial y visualmente consistente. Aprovecha componentes y datos existentes cuando sea razonable. No conviertas la página en un muro de texto ni repitas innecesariamente la home.

### B. Página Inicio

- Mejorar la explicación de qué hace NEXARIS en el primer pantallazo y el resumen corporativo.
- Mantener jerarquía entre propuesta de valor, servicios, proceso, conceptos y CTA.
- Dejar claro que los proyectos actuales son conceptos demostrativos, no trabajos de clientes.
- Evitar métricas o afirmaciones de experiencia que no se puedan demostrar.

### C. Página Contacto

- Mantener el diseño preparado para correo, teléfono y WhatsApp, pero dejarlo oculto mientras no haya datos oficiales.
- No inventar ni inferir dirección de correo, número, redes sociales o dirección física.
- Dejar variables de contacto vacías en .env.example.
- No solicitar esos datos ahora: el equipo decidió dejarlos para una fase posterior.
- Revisar que los enlaces de contacto, cuando se configuren, sean válidos, accesibles y seguros.
- Explicar de manera veraz qué sucede al enviar el formulario.
- El backend actual guarda solicitudes en el entorno local; no afirmar que se envía un correo al equipo si esa integración no existe.
- No declarar que el formulario es apto para producción hasta verificar API y persistencia reales en un entorno público.
- Si no se puede entregar un flujo público funcional sin credenciales o infraestructura pendiente, documentarlo claramente y no fingir éxito.

### D. Identidad visual y experiencia

- Cumplir el sistema de marca monocromático de NEXARIS.
- Usar los logos e iconos del brand kit oficial.
- Conservar el lema exacto WE ARE NEXT.
- Mantener consistencia con el header, footer, botones, fondos y tipografía actuales.
- Hacer que Nosotros y Contacto funcionen en escritorio, tablet y móvil.
- Revisar navegación por teclado, foco visible, encabezados semánticos, nombres accesibles y contraste.
- Respetar prefers-reduced-motion.
- Evitar introducir librerías o dependencias nuevas si no son necesarias.

## Restricciones importantes

- No inventes fundadores, nombres, fotografías, cargos, historias personales, clientes, testimonios, reseñas, certificaciones, premios, resultados, métricas, antigüedad, datos legales ni contacto.
- No publiques dirección física, NIT, razón social ni datos personales sin aprobación.
- No conviertas conceptos demostrativos en portfolio real.
- No cambies el lema ni el estilo monocromático.
- No borres ni sobrescribas trabajo existente de Codex o del usuario.
- No alteres archivos .env reales ni muestres sus valores. Nunca leas secretos a la salida de consola.
- No agregues ni registres base de datos, .data, node_modules, test-results, dist, .next, capturas privadas ni archivos temporales en Git.

## Validación obligatoria

Ejecuta y registra resultados reales:
1. npm run format:check
2. npm run lint
3. npm run typecheck
4. npm test
5. npm run test:e2e
6. npm run build, solo cuando sea seguro.

Hay servidores Next.js y API locales que pueden estar activos y compartir el directorio de build. No los detengas ni ejecutes un build concurrente que pueda corromper su salida. Primero identifica procesos y uso del directorio. Si no es seguro reconstruir, deja constancia y no interrumpas procesos ajenos.

Añade o ajusta pruebas para:
- Contenido principal de Nosotros.
- Seis áreas de servicio.
- Misión, visión, principios y etapas.
- No desbordamiento horizontal en móvil.
- Accesibilidad WCAG A/AA en Nosotros y Contacto.
- Canales directos ocultos cuando las variables están vacías.
- Enlaces válidos cuando se usan valores de prueba, sin comprometer datos reales.
- Honestidad del formulario y su resultado.

Confirma que las rutas principales responden correctamente en el entorno local.

## Documentación y memoria

- Actualiza docs/website/COMPANY_PROFILE_CONTENT.md si cambias contenido aprobado.
- Actualiza project-memory/PROJECT_STATE.json con lo realmente verificado.
- Registra los cambios, las pruebas, sus resultados, las limitaciones y los próximos pasos.
- Mantén como pendientes los datos de contacto, perfiles personales, datos legales, dominio/redes, portfolio real y revisión de privacidad.
- No marques como completada la publicación, producción, integración de correo o persistencia de producción si no existe evidencia.

## Git y publicación

Esta tarea es de implementación y validación local.
- No hagas commit.
- No hagas push.
- No crees un Pull Request.
- No cambies la rama principal.
- No despliegues el sitio.
- No registres dominios ni contrates servicios.
- No envíes mensajes a clientes ni hagas acciones externas.

Deja los archivos listos para revisión del equipo fundador.

## Entrega final de Codex

Al terminar, informa:
1. Qué revisaste y qué modificaste.
2. Qué páginas y componentes quedaron listos.
3. Qué archivos cambiaste.
4. Resultado exacto de cada prueba ejecutada.
5. Si se pudo o no ejecutar un build nuevo y por qué.
6. Qué sigue pendiente y por qué.
7. Confirma expresamente que no hiciste commit, push ni deploy.

Empieza ahora. No pidas datos de contacto: deliberadamente se dejan para una fase posterior.