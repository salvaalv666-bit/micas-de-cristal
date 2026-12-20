# Mica de cristal

Página de un solo producto para venta local en Santa María Teopoxco y alrededores de la carretera federal Huautla de Jiménez. No solicita nombre, correo ni teléfono.

## Publicar con GitHub Pages

En el repositorio, abre **Settings → Pages**, elige **Deploy from a branch**, selecciona `root` y la carpeta `/ (root)`, y guarda. La página estará en `https://salvaalv666-bit.github.io/micas-de-cristal/`.

## Activar el chat privado con alias

La página usa Tawk.to para el chat. La propiedad y el widget ya están configurados en `script.js`:

1. Crea una cuenta en Tawk.to con el nombre de la tienda, no con un nombre personal.
2. Crea una propiedad y un widget para este sitio.
3. En Tawk.to, configura el perfil del agente con el nombre público de la tienda y desactiva el formulario previo al chat o los campos obligatorios de nombre y correo, para que las personas puedan escribir como visitantes.
4. Copia el identificador de propiedad y el identificador del widget del código de instalación.
5. Si cambia la cuenta o el widget, reemplaza `CHAT_PROPERTY_ID` y `CHAT_WIDGET_ID` en `script.js`.
6. Activa las notificaciones de mensajes y responde desde el panel o la aplicación de Tawk.to.

Los identificadores del widget son públicos y no son contraseñas. Nunca pongas claves privadas en el JavaScript de la página.

El chat puede evitar que comprador y vendedor vean sus nombres si se usan alias, pero no ofrece anonimato total: Tawk.to puede procesar mensajes y datos técnicos como IP o información del navegador. Evita pedir o enviar nombres, teléfonos o direcciones personales por el chat; coordina la entrega en un punto local acordado.
