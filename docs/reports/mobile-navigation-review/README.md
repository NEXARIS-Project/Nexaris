# Revisión del menú móvil NEXARIS

Fecha: 2026-12-01

## Diagnóstico

No fue posible reproducir el fallo persistente informado en el navegador disponible: la hidratación terminó, la hamburguesa recibió el clic/toque y no se observaron errores de página o consola. Sí se encontró un punto frágil en la implementación previa: React cambiaba `open` y dependía de un `useEffect` pasivo para ejecutar `dialog.showModal()`. El botón, el estado React y el estado modal nativo podían quedar temporalmente desincronizados; una excepción de `showModal()` también podía dejar `aria-expanded="true"` sin un diálogo modal visible. No se encontraron reglas CSS que ocultaran el diálogo abierto, desajuste en el breakpoint de 840 px, capa que interceptara el botón ni bloqueo del precargador.

## Corrección

El diálogo ahora se abre sincrónicamente desde el evento de activación y se cierra sincrónicamente desde los controles, Escape, el fondo, la navegación y el cambio a escritorio. El efecto conserva la gestión de foco, inertness y scroll y restaura el foco a una navegación visible si el activador desaparece en escritorio.

## Evidencia visual

- Menú cerrado, 390 × 844: [menu-closed-390x844.png](menu-closed-390x844.png)
- Menú abierto, 390 × 844: [menu-open-390x844.png](menu-open-390x844.png)
- Menú abierto, pantalla pequeña 320 × 700: [menu-open-320x700.png](menu-open-320x700.png)
- Menú abierto, pantalla mediana 768 × 1024: [menu-open-768x1024.png](menu-open-768x1024.png)

Las capturas se tomaron con Chromium sobre el servidor Next.js local en el puerto 3100. No representan una prueba en un dispositivo físico.

## Resultado de comprobaciones

- `npm run format:check`: aprobado.
- `npm run lint`: aprobado.
- `npm run typecheck`: aprobado usando una `DATABASE_URL` local sintética solo para generar Prisma Client; no se abrió conexión de base de datos.
- Suite Playwright completa: 28/29 en el puerto 3100. La única falla fue la persistencia del formulario porque el API ya activo permite `http://127.0.0.1:3000` y bloquea por CORS el origen aislado `http://127.0.0.1:3100`. La prueba de persistencia pasó al correr en el origen autorizado 3000.
- Pruebas enfocadas del menú: 11/11 aprobadas en Playwright, incluyendo apertura con clic y toque, modal nativo, fondo, Escape, cierre por enlace, foco, scroll, diez ciclos y responsive en los breakpoints 840/841 px. Servidor aislado del worktree en el puerto 3100.
- `npm test`: no pudo cargar el runner por `uv_os_get_passwd returned ENOMEM` en Node.js; no hubo aserciones ejecutadas.
- `npm run build`: no ejecutado para evitar sobrescribir `.next` mientras hay servidores Next.js activos.
- Commit publicado: `14a42b8fe45e478ee7c55820b3ec8c6e10bddc46` en `fix/mobile-navigation-menu`.
- El conector GitHub devolvió `403 Resource not accessible by integration` al crear el PR. La rama está publicada y lista para abrir el PR desde [GitHub](https://github.com/THEJOTA04/Nexaris/pull/new/fix/mobile-navigation-menu); no se hizo merge ni deploy.
