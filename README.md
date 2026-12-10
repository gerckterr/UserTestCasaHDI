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
