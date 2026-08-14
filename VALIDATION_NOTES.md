# Validación de la exportación estática

La versión HTML carga correctamente desde un servidor estático local. El hero, las fuentes locales, las imágenes locales, el diseño oscuro cinematográfico, los botones de contacto, Instagram y YouTube aparecen correctamente. La galería carga fotos de forma local y el contenido principal coincide visualmente con la web original.

Durante la comprobación se verificó que los contadores se animan desde `0` a sus valores finales. Los filtros de galería también están validados con los mismos recuentos que la versión original: **Todos: 17**, **Club: 9**, **Fiestas: 8** y **Estudio: 4**.

El modal de descarga de sesiones se abre correctamente, muestra el paso para seguir la cuenta de Instagram y, tras marcar la confirmación, habilita el enlace local `assets/pack-session-vol-1.rar`. Los recursos remotos de imágenes y el RAR original ya no son necesarios para que la web funcione en Cloudflare Pages.
