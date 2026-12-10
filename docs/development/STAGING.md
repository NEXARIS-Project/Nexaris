# Entorno local de staging

Este procedimiento crea una instancia aislada para validar la integración sin Docker, hosting, DNS, credenciales reales ni datos de clientes. No es staging público ni sustituye las verificaciones de un proveedor PostgreSQL/TLS.

## Requisitos y aislamiento

- Windows PowerShell, Node.js 24+, npm y dependencias instaladas con `npm ci`.
- PGlite escucha solo en loopback y su directorio debe ser exclusivo de staging. No uses `.data/postgres`, porque puede contener datos locales que quieras conservar.
- Los siguientes valores de conexión son marcadores locales, no credenciales de producción. No guardes valores reales en este archivo ni en Git.
- Telegram se deja desactivado en los procesos de staging local. Las pruebas automatizadas del servicio Telegram sustituyen `fetch` y no contactan la API externa.

## Inicio

Abre tres terminales PowerShell en la raíz del repositorio. Usa `npm.cmd` si la política local bloquea `npm.ps1`.

Terminal 1 — base aislada:

```powershell
$env:PGLITE_PORT = '5433'
$env:PGLITE_DATA_DIR = '.data/staging/postgres'
npm.cmd run dev:db
```

Terminal 2 — API y migraciones:

```powershell
$env:DATABASE_URL = 'postgresql://staging:local-placeholder@127.0.0.1:5433/postgres?schema=public'
$env:API_PORT = '4000'
$env:WEB_ORIGIN = 'http://127.0.0.1:3000'
$env:TELEGRAM_BOT_TOKEN = ''
$env:TELEGRAM_CHAT_ID = ''
npm.cmd run db:generate
npm.cmd run db:migrate
npm.cmd run dev:api
```

Terminal 3 — web:

```powershell
$env:NEXT_PUBLIC_API_URL = 'http://127.0.0.1:4000'
Remove-Item Env:NEXT_PUBLIC_SITE_URL -ErrorAction SilentlyContinue
npm.cmd run dev:web
```

Abre `http://127.0.0.1:3000/contacto`. API health está en `http://127.0.0.1:4000/api/health`. El sitio y API son accesibles solo desde el equipo local; no publiques estos puertos en una interfaz de red.

## Comprobaciones

1. Confirma `status=ok` y `database=connected` en `/api/health`.
2. Recorre el formulario con nombre/correo `.test`, teléfono sintético, tipo de proyecto y consentimiento; confirma recibo HTTP 201.
3. Verifica persistencia por el ID devuelto con `npm.cmd run db:verify -- <UUID>`. El comando muestra estado y fecha, no los campos de contacto.
4. Envía un teléfono inválido de prueba y confirma HTTP 400 sin recibo.
5. Ejecuta `npm.cmd run test:e2e -- --workers=2`; incluye prevención de duplicados, errores, seis viewports y Axe.
6. Para Telegram local, ejecuta `npm.cmd test`; las pruebas usan `fetch` simulado. Una notificación real exige un grupo de staging aprobado y configuración segura fuera de Git, y no se envía con este procedimiento.

No uses direcciones de clientes, teléfonos reales ni textos recibidos de clientes. Cada envío válido crea una fila en la base local; conserva esa base o aplícala solo a pruebas sintéticas.

## Copia y restauración local de PGlite

Este es un control de continuidad básico para los archivos PGlite locales, no un backup de PostgreSQL de producción:

1. Detén primero API y web con `Ctrl+C`; detén PGlite con `Ctrl+C` para cerrar sus archivos de forma limpia.
2. Copia `.data/staging/postgres` a un directorio nuevo bajo `.data/staging/backups/`; no sobrescribas snapshots existentes.
3. Restaura la copia a un directorio nuevo, configura `PGLITE_DATA_DIR` a esa ruta y usa otro puerto, por ejemplo `5434`.
4. Apunta `DATABASE_URL` al puerto de restauración, comprueba `/api/health` y `npm.cmd run db:migrate` (debe indicar que no hay migraciones pendientes).
5. Conserva el original hasta confirmar la restauración; no borres datos para completar esta prueba.

Para staging/producción PostgreSQL se debe diseñar un mecanismo del proveedor o `pg_dump` cifrado, retención fuera del host y una restauración ensayada en una base aislada. No se han configurado credenciales, backups ni recuperación de un proveedor real.

## Límites

- Este flujo no termina TLS ni comprueba dominio/HTTPS. HTTPS requiere un entorno de staging autorizado con certificado vigente y proxy configurado.
- La configuración local no instala Nginx/systemd, crea recursos pagos ni toca DNS.
- `npm run dev:web` es servidor de desarrollo. Para pruebas de build usa `npm.cmd run build` con `NEXT_PUBLIC_API_URL` configurado durante el build y el `start` de producción en loopback; mantén staging fuera de indexación y protegido por el proxy de hosting.
- No actives Telegram real ni copies credenciales de `.env` a esta guía.
