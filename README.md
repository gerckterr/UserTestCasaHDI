# User test · Seguro de Casa HDI

Prototipo navegable del cotizador de Seguro de Casa (mobile y desktop) con preguntas por tramo.
Cada sesión se guarda en un Google Sheet: una fila por persona, que se actualiza en cada pantalla,
así se ve hasta dónde llegó aunque abandone.

**Link de la prueba (GitHub Pages):** https://gerckterr.github.io/UserTestCasaHDI/

## Flujo
Portada → 1 Casa → 2 Contacto (código en la misma pantalla, código de prueba `482915`) → 3 Paquetes
(Mensual / Anual con 12 MSI) → **Preguntas tramo 1** → 4 Identidad (INE simulado o manual) →
5 Póliza → **Preguntas tramo 2** → 6 Pago (tarjeta ficticia precargada) → ¡Todo listo! → **Preguntas finales**.
Botón "Me atoré" en todo el flujo.

## 1. Conectar el Google Sheet (una sola vez)
1. Crea un Google Sheet nuevo, por ejemplo "User test Casa HDI – Resultados".
2. Menú **Extensiones → Apps Script**. Borra lo que haya y pega el contenido de `apps-script/Code.gs`. Guarda.
3. **Implementar → Nueva implementación →** tipo **Aplicación web**.
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier usuario**
4. Autoriza los permisos y copia la **URL de la aplicación web** (termina en `/exec`).
5. En `index.html`, busca `const SHEET_URL='';` y pega la URL entre las comillas. Sube el cambio.

El Sheet crea solo dos pestañas:
- **Sesiones:** perfil, pantalla alcanzada, elecciones (paquete, mensual/anual, contado/MSI, INE/manual),
  segundos por tramo, respuestas y clics clave.
- **Me atoré:** una fila por cada vez que alguien usó el botón, con el paso y el motivo.

Si cambias `Code.gs` después, usa **Implementar → Administrar implementaciones → Editar → Nueva versión**
para que la misma URL tome el cambio.

## 2. Publicar en GitHub Pages
1. Sube `index.html`, `.nojekyll`, `README.md` y la carpeta `apps-script/` a la rama `main`.
2. En el repositorio: **Settings → Pages → Build and deployment → Deploy from a branch → main / (root)**.
3. En un par de minutos la prueba queda en https://gerckterr.github.io/UserTestCasaHDI/

## Notas
- Precios y coberturas son de ejemplo (coberturas del 10 dic 2026, pendientes de confirmar vigencia).
- La versión dentro de claude.ai guarda en su propia base de datos; la de GitHub Pages guarda en el Sheet.
