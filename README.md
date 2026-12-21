# Time Registry

App web estática (GitHub Pages) para registrar el tiempo trabajado fuera de la oficina.

## Archivos
- `index.html` — la app completa.
- `config.js` — lo que configura el dueño del repo:
  - `weeklyHours`: horas de trabajo a la semana.
  - `adminCode`: huella PBKDF2 del código de administrador (desbloquea nombre e ID y restablece Face ID / huella). Para cambiar el código abre `hash.html` en el sitio, genera un código nuevo y pega el bloque aquí.
  - `requireBiometric`: `true` para exigir Face ID / huella al registrar.
- `hash.html` — generador del código de administrador y su huella.
- `lib/` — librerías del PDF (jsPDF, AutoTable, pdf-lib, pdf.js) con sus licencias en `lib/LICENSES.txt`. Van dentro del repositorio para no depender de servidores externos.
- `nfc-test.html` — prueba si unas tarjetas NFC son llaves FIDO2.
- `sw.js`, `manifest.webmanifest`, íconos — permiten que la app funcione sin internet y se instale como app. No hay que editarlos: la copia sin conexión se renueva sola con cada versión.
- `version.json` — versión publicada; el botón "Buscar actualizaciones" la compara con la instalada.
- `logo.png` — (opcional) logo para la esquina del PDF.

## Publicar una nueva versión
1. Cambia `APP_VERSION` y agrega la nota en `RELEASE_NOTES` dentro de `index.html`.
2. Cambia `version` en `version.json` al mismo número.
3. Sube los cambios al repositorio.

Los registros se guardan solo en el dispositivo del empleado. Para pasarlos a otro dispositivo: Ajustes → Guardar respaldo / Abrir respaldo.
