# NEXARIS V1 — preparación de release

Fecha de auditoría: 2026-12-09
Alcance: preparación documental del PR #4 y planificación de lanzamiento. No se fusionó, desplegó, accedió a producción, envió tráfico de prueba a Telegram ni modificó DNS o bases reales.

## Decisión de readiness

**PENDIENTE — no listo para autorizar el lanzamiento público.** El PR está validado en CI, pero el repositorio no contiene un despliegue de producción ni evidencia de dominio/TLS, PostgreSQL administrado, restauraciones de backup, monitorización, credenciales aprobadas o revisión legal. Este documento propone un procedimiento; no describe infraestructura ya instalada.

## Staging local ejecutado

El 2026-12-09 se montó una prueba local aislada en este equipo, sin Docker ni infraestructura externa:

- PGlite escuchó en `127.0.0.1:5433`; API en `127.0.0.1:4000`; web en `127.0.0.1:3000`. Se usó una ruta de datos bajo `.data/staging/`, sin tocar `.data/postgres`.
- Prisma generó el cliente y aplicó las dos migraciones a la base vacía de staging.
- `GET /api/health` devolvió `status=ok`, `database=connected`; `/contacto` devolvió HTTP 200.
- El envío de una solicitud sintética devolvió recibo; Prisma verificó una fila `NEW` con teléfono presente. No se incluyeron campos personales en la salida de verificación.
- Un teléfono sintético inválido fue rechazado con HTTP 400.
- `npm.cmd run test:e2e -- --workers=2`: 29/29 pasaron contra los servidores locales, incluidos formulario, errores, duplicados, viewports y Axe.
- `npm.cmd test`: 12/12 pasaron al reintentarlo con permisos elevados. La invocación normal del sandbox falló antes de ejecutar las pruebas por `uv_os_get_passwd returned ENOMEM` de Node; `npm run db:verify` pasó al ejecutarse elevado.
- `npm.cmd run lint`, `npm.cmd run format:check` y `tsc --noEmit` en API/web/content pasaron. No ejecuté build local mientras el servidor Next de staging está activo; los flujos CI #19/#20 sí completaron el build y el resto de checks en el SHA publicado `c4e258f810ae05e7c53a7e096726c296a13f6eac`.
- La comprobación del log de API no encontró el nombre, correo, teléfono ni descripción sintéticos.
- Se copió un snapshot de la base PGlite local (983 archivos, 40,205,219 bytes) sin escrituras concurrentes; la copia abrió en `127.0.0.1:5434`, Prisma encontró la fila/telefono, `db:migrate` reportó cero migraciones pendientes y una API en `127.0.0.1:4001` devolvió health conectado.
- Se probó `PGLITE_DATA_DIR` con otra base nueva en `127.0.0.1:5435` y las dos migraciones aplicaron. El servidor temporal se detuvo; su directorio de datos de prueba se conserva bajo `.data/staging/`.
- Telegram permaneció desactivado. No se usaron credenciales ni se envió mensaje real; CI contiene pruebas Telegram con `fetch` simulado.

La copia/restauración anterior demuestra recuperación de una instancia local PGlite inactiva; no equivale a un backup PostgreSQL verificable, cifrado o con retención. Tampoco se probaron HTTPS, dominio, Nginx/systemd, restauración de PostgreSQL, rollback de artefactos ni entrega real de Telegram. El proceso local principal de staging queda disponible en `http://127.0.0.1:3000` mientras sus procesos sigan ejecutándose.

El servidor PGlite permite ahora `PGLITE_DATA_DIR` para separar sus archivos de datos; el valor predeterminado existente `.data/postgres` no cambia. Consulta [docs/development/STAGING.md](docs/development/STAGING.md) para reproducir la instancia aislada.

## PR #4 y evidencias

- URL: https://github.com/NEXARIS-Project/Nexaris/pull/4
- Estado observado al preparar la fase: abierto, Draft, mergeable; base `feat/nexaris-v1-release`, head `fix/contact-form-country-selector`.
- SHA de head verificado al cierre: `c4e258f810ae05e7c53a7e096726c296a13f6eac`.
- El diff pasó de 23 archivos en la revisión previa a 26 archivos tras incluir staging/runbook/memoria. GitHub no reporta hilos ni revisiones registradas.
- GitHub Actions #9–#14: completadas con `success`. #9/#10 verifican `25c81be2d5e85d04fa062b7d95db0feea16aa094`; #11/#12 verifican `e9f9543ab491b9eeec59cca19b92e5983570a08d`; #13/#14 verifican el head `f3b9412c2fa74674bd826edaf517409c4baf4f12`. En cada pareja, el primero es `push` y el segundo `pull_request`.
- La conexión GitHub reportó `mergeable: true`; `gh` no está instalado en el entorno local, así que la consulta se hizo por el conector GitHub.
- La descripción del PR conserva la plantilla original: la actualización del checklist por el conector recibió `403 Resource not accessible by integration`; el navegador conectado no estaba disponible. El checklist actualizado sí está aquí y en `docs/development/STAGING.md`.
- Los flujos #17/#18 pasaron en el SHA anterior `8db2821da9279d1c74cd733f3758947069766265`; los flujos #19/#20 confirmaron el commit de staging actual.
- CI #19 (push, `48404561720`) y #20 (pull_request, `48404580652`) completaron con `success` en el SHA actual `c4e258f810ae05e7c53a7e096726c296a13f6eac`, incluyendo npm ci, Prisma, tests, typecheck, lint, build, Playwright y npm audit.
- Verificación local observada: `git diff --check origin/feat/nexaris-v1-release...HEAD` pasó. Tests, build, typecheck, lint, formato, Prisma, Playwright y auditoría constan como aprobados en CI y en `project-memory/PROJECT_STATE.json` para los commits indicados.

### Checklist del PR

- [x] Frontend: selector de país, envío del teléfono internacional, mensajes y guardia de doble envío cubiertos por E2E.
- [x] Backend: validación DTO y persistencia del teléfono cubiertas por tests y CI.
- [x] Base de datos: migración aditiva y generación Prisma aprobadas en CI; aplicación local en PGlite aislado.
- [x] Integración: notificación Telegram opcional, errores best-effort y formato probados con `fetch` simulado.
- [x] Documentación del cambio de Telegram/privacidad revisada.
- [x] CI: flujos #9–#14 y #17–#20 exitosos en los SHAs indicados arriba.
- [x] Sin secretos de producción añadidos al diff; `.env.example` contiene solamente configuración local ilustrativa y campos Telegram vacíos.
- [ ] Revisión humana del PR y de los cambios de privacidad.
- [ ] Activar “Ready for review” y fusionar: requiere decisión del responsable; este documento no lo hace.

## Arquitectura de producción propuesta

No hay hosting ni topología de producción seleccionados en el repositorio. Para la aplicación actual, una opción compatible es un único dominio detrás de un proxy HTTPS:

```text
Navegador ── HTTPS ──> Proxy inverso (Nginx o equivalente)
                           ├── /api/* ──> NestJS, loopback/red privada
                           └── /*      ──> Next.js, loopback/red privada
NestJS ── red privada ──> PostgreSQL administrado o privado
NestJS ── salida HTTPS ──> Telegram Bot API (opcional)
```

La web publica `POST /api/enquiries` en el mismo origen cuando `NEXT_PUBLIC_API_URL` está vacío. Por eso el proxy debe enrutar `/api/*` a NestJS antes de la ruta general de Next.js. La alternativa de un API en otro origen exige configurar explícitamente `NEXT_PUBLIC_API_URL`, `WEB_ORIGIN` y la CSP `connect-src` para el dominio elegido; esa configuración no existe hoy y no se validó. No expongas PostgreSQL a Internet.

- **Next.js:** build de producción (`npm run build`) y servidor Node (`npm run start -w @nexaris/web`); el dominio público canónico debe estar presente como `NEXT_PUBLIC_SITE_URL` durante el build. `.next` es artefacto de build.
- **NestJS:** build (`npm run build -w @nexaris/api`) y servidor Node (`npm run start -w @nexaris/api`). Debe permanecer en red privada. `/api/health` comprueba conectividad de base de datos.
- **PostgreSQL:** usar PostgreSQL estándar, no PGlite. Restringir acceso a la red de aplicación, exigir TLS cuando la base sea remota y habilitar cifrado/retención del proveedor.
- **Proxy/TLS:** usar certificado gestionado y renovación automática; redirigir HTTP a HTTPS y terminar TLS en el proxy. Revisar cabeceras y rutas con la configuración concreta antes del tráfico público.
- **Nginx/systemd:** no hay archivos de Nginx, unidades systemd ni un servidor Linux asociado en este repositorio. Si se elige VPS, crear configuración gestionada para proxy y dos servicios Node con usuario sin privilegios, directorio de trabajo, `NODE_ENV=production`, reinicio controlado y secretos vía gestor de secretos/credenciales del host. No se ha instalado ni configurado nada.

### Variables de entorno

Valores y dominios de producción se suministran al sistema de despliegue de manera segura; no se deben copiar valores locales de `.env.example` a producción.

| Variable                      | Servicio                  | Uso / requisito                                                                                                |
| ----------------------------- | ------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `DATABASE_URL`                | API / Prisma              | Obligatoria. DSN PostgreSQL privado; credencial de mínimo privilegio y TLS si aplica.                          |
| `WEB_ORIGIN`                  | API                       | Origen exacto del sitio permitido por CORS, por ejemplo `https://<dominio-aprobado>`.                          |
| `API_PORT`                    | API                       | Puerto interno del proceso; alinear con el proxy y el gestor de servicios.                                     |
| `NEXT_PUBLIC_SITE_URL`        | Web, build time           | URL HTTPS canónica aprobada; afecta metadatos, sitemap y robots.                                               |
| `NEXT_PUBLIC_API_URL`         | Web, build time, opcional | Vacía para ruta same-origin `/api`; si se usa otra URL, actualizar CORS y CSP además.                          |
| `TELEGRAM_BOT_TOKEN`          | API, opcional             | Secreto del bot; guardar solo en un gestor de secretos/entorno API.                                            |
| `TELEGRAM_CHAT_ID`            | API, opcional             | ID del grupo privado aprobado; los datos personales y la descripción se comparten con Telegram al habilitarlo. |
| `NEXT_PUBLIC_CONTACT_EMAIL`   | Web, opcional             | Dirección pública verificada, aprobada por responsables.                                                       |
| `NEXT_PUBLIC_CONTACT_PHONE`   | Web, opcional             | Teléfono público verificado.                                                                                   |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Web, opcional             | Número público verificado en formato admitido por la aplicación.                                               |

`POSTGRES_PASSWORD` solo se necesita para el Compose local presente en el repo; no es el mecanismo recomendado para credenciales del PostgreSQL de producción. `PGLITE_PORT` y `PGLITE_DATA_DIR` son solo locales; el directorio PGlite predeterminado sigue siendo `.data/postgres`, y staging puede apuntarlo a una carpeta aislada. No expongas variables `NEXT_PUBLIC_*` con valores privados: Next las incorpora al bundle del navegador.

## Migraciones, copias y recuperación

La migración `20261203010000_add_enquiry_phone` ejecuta `ALTER TABLE "enquiries" ADD COLUMN "phone" VARCHAR(30);`. Es aditiva y nullable: no reescribe ni elimina filas existentes. Se aplicó en PGlite aislado y CI usa PostgreSQL de servicio; no se aplicó a producción.

Antes del primer despliegue y de cada migración:

1. Confirmar que el destino es la base correcta y que existe un backup reciente, cifrado y con retención aprobada.
2. Probar restauración en un entorno aislado y comprobar disponibilidad/consistencia de la aplicación restaurada.
3. Desplegar artefactos versionados y ejecutar `npm run db:migrate` una sola vez desde un job de release con `DATABASE_URL` del entorno elegido. No usar `db:dev`, reset ni migraciones destructivas en producción.
4. Para este cambio, aplicar la migración antes de iniciar la nueva API: la columna admite `NULL`, pero el nuevo API exige el teléfono en solicitudes.
5. Desplegar API y web coordinadamente. Las versiones antigua y nueva del API no son compatibles con el payload nuevo/antiguo en todas las combinaciones; evitar una actualización parcial prolongada. Preferir cambio atómico de tráfico o ventana breve de mantenimiento.
6. Comprobar salud, formulario y logs con los pasos operativos de abajo.

**Rollback:** detener la promoción de tráfico y volver a los artefactos previos de web/API mediante el mecanismo del hosting. No revertir ni borrar la columna `phone`: es nullable y la versión anterior puede ignorarla, preservando datos. Si la nueva web sigue activa, su payload incluye `phone`, así que restaurar ambos artefactos coordinadamente. Restaurar un backup solo ante corrupción o pérdida confirmada, con aprobación del responsable de datos y evaluación explícita de pérdida de escrituras posteriores al backup. No ejecutar `DROP COLUMN` como rollback.

## Logs, alertas y privacidad

- Registrar salida de procesos en el colector del hosting o journald si se elige systemd, con rotación, acceso restringido y retención aprobada. Nest no debe registrar cuerpos de solicitud; no añadir correo, teléfono, descripción, token ni URL completa del bot a logs.
- Alertar ante reinicios repetidos, `/api/health` no saludable, errores 5xx, presión de almacenamiento y fallo/retraso de backups. El health check actual confirma API y conexión a DB, no notificación Telegram.
- Definir quién responde a alertas, escalamiento, RPO/RTO y procedimiento de restauración antes del lanzamiento; no están configurados ni verificados en este repo.
- El formulario almacena datos de contacto, teléfono y descripción. La página de privacidad aún requiere identidad legal, jurisdicción, base/finalidad, retención, eliminación, canal de derechos y revisión de la transferencia a Telegram. No recibir envíos públicos hasta aprobación de privacidad y destino de los datos.
- Telegram es best-effort y opcional; errores no invalidan la persistencia. Mantener el token fuera de Git, frontend y logs. El destino debe ser un grupo privado con miembros aprobados y acceso mínimo.

## Procedimiento de verificación operativa

Ejecutar primero en staging con datos sintéticos, dominio controlado y grupo Telegram de pruebas. No usar datos de clientes. Para comprobar Telegram real se requiere autorización y credenciales/destino de staging aprobados; las pruebas CI actuales usan `fetch` simulado.

1. **Sitio:** abrir la URL HTTPS de staging; revisar Inicio, Contacto, certificado, redirección HTTP→HTTPS, recursos y consola del navegador.
2. **Móvil/escritorio:** recorrer el formulario en viewport móvil y escritorio, navegación por teclado, foco, layout y mensajes; repetir en navegadores acordados por QA.
3. **Teléfono:** elegir país, introducir un número sintético válido, confirmar prefijo y payload internacional en la solicitud de red. En staging, probar vacío y formato inválido y confirmar que no se envía la solicitud.
4. **Persistencia:** enviar una solicitud sintética única. Confirmar `201` y recibo; comprobar la fila por ID usando una consulta que devuelva solo existencia, fecha y presencia del teléfono, sin imprimir PII. Confirmar que no hay duplicados.
5. **Telegram:** solo con integración de staging autorizada, confirmar recepción en el grupo privado de pruebas, contenido escapado y presupuesto etiquetado como indicado por el usuario. No interpretar el mensaje como cotización.
6. **Errores:** en staging, provocar temporalmente API no disponible y luego fallo controlado de entrega Telegram. El formulario debe mostrar error sin declarar persistencia cuando API/DB falla; cuando DB guardó y Telegram falla, debe conservar el recibo de éxito y dejar evento operativo sin PII.
7. **Cierre:** borrar datos sintéticos conforme a la política de staging, guardar los resultados no sensibles y confirmar alertas/backup/restauración según el runbook del hosting.

No se ejecutaron visitas, envíos ni consultas en servicios reales durante esta preparación.

## Checklist de lanzamiento

- [x] PR sincronizado con la base observada y sin conflictos reportados por GitHub.
- [x] Checks CI #9–#14 exitosos en sus respectivos SHAs.
- [x] Migración del teléfono revisada como aditiva/nullable.
- [ ] Revisión humana del diff, privacidad y decisión de sacar el PR de Draft.
- [ ] Aprobar razón social/identidad, jurisdicción, privacidad, retención/eliminación y contacto de derechos.
- [ ] Elegir hosting/arquitectura, dominio, DNS, proxy, HTTPS y estrategia de despliegue.
- [ ] Provisionar PostgreSQL privado, rol de mínimo privilegio, TLS y almacenamiento suficiente.
- [ ] Configurar secretos por gestor del hosting; decidir si Telegram se habilita y aprobar grupo privado.
- [ ] Configurar backups cifrados/retención y demostrar una restauración.
- [ ] Configurar logs, rotación, alertas, responsables, RPO/RTO y recuperación.
- [ ] Ejecutar checklist operativo completo en staging y documentar resultados.
- [ ] Confirmar despliegue atómico/ordenado de API y web y rollback de artefactos.
- [ ] Revisar datos reales mínimos de contacto, páginas legales y contenido público aprobado.
- [ ] Obtener autorización expresa antes de fusionar y antes de desplegar.

## Acciones con intervención humana

El responsable del proyecto debe aprobar el contenido legal y la política de datos, decidir hosting/dominio, aprobar grupo Telegram y credenciales, definir backups/alertas y RPO/RTO, aceptar la revisión del PR y autorizar por separado cualquier merge o despliegue. Ninguna de estas decisiones se infiere de los checks de CI.
