# Estado de Los Hijos del Desorden

**3C.4B pendiente de aprobación** en `feat/cuentos-editoriales`, sobre la entrega 3C.4A (`0bdd621`), que incluye el lector híbrido. No se han fusionado ramas.

**Fase 3C.3 pendiente de integración** en `feat/lector-hibrido`. Revisión funcional `51d7e83`. Develop y la biblioteca aprobada coinciden en `edd9e4e`. Main sigue en `b07c6f7`.

La prioridad es que lectores de 12 a 18 años descubran y lean historias. Hay 15 páginas HTML con estilos en css/, datos en datos/, lógica en js/ y recursos en assets/. El [mapa](arquitectura.md) explica el recorrido desde el emblema a ciudades, personajes, atlas, cuatro libros y muestras. También hay juegos, tienda de prueba y perfil local.

- **Hecho.** La biblioteca en `saga.html` presenta las cuatro novelas, sus muestras y los tres cuentos de «Historias entre vapor y hollín». «Continuar lectura» muestra la novela y el fragmento guardados. Las ciudades y las novedades siguen disponibles después del lector.
- **Aprobado.** Conservar tecnología, canon e identidad. Alcance y límites en [decisiones](decisiones.md).
- **Siguiente paso.** Revisar la colección con Jorge. Esperar aprobación antes de integrar o comenzar otra fase.

## Validación de 3C.4B

- Chromium a 320, 390, 768 y 1366 px. Se recorrieron los quince capítulos y se cotejaron párrafos, cursivas y orden de ilustraciones con los JSON. Los dos manuscritos nuevos se reconstruyeron desde esos datos y coincidieron con los Markdown. Se comparó el objeto de El pájaro de cobre con la revisión anterior y se conservaron sus tres imágenes.
- Se probaron las portadas y seis ilustraciones, enlaces directos, navegación con Intro y Escape, tamaño, modo nocturno, modo sin distracciones, historial, retorno y marcas independientes tras recarga. A 320 px se recuperaron los bloques p07, p08 y p11 del capítulo IV de los tres cuentos en orden de colección. Texto principal sobre fondo base de 13,30:1 en claro y 13,26:1 en nocturno.
- Se verificaron los nueve destinos relacionados, incluidos los filtros de ciudad y los distritos seleccionados, los ocho fragmentos de novelas y el carrito con cantidades, totales, persistencia y eliminación sin pedidos. Sin desbordamiento de página ni errores de consola observados en los recorridos finales de cuentos. Pendientes dispositivos físicos y lectores de pantalla.
- Estantería en [escritorio](capturas/coleccion-1366.webp) y [móvil](capturas/coleccion-390.webp). Capítulo III de La ruta que faltaba en [escritorio](capturas/capitulo-1366.webp) y [móvil](capturas/capitulo-390.webp).

## Validación de 3C.4A

- Chromium a 320, 390, 768 y 1366 px con el cuento original. Se compararon los cinco capítulos, los 100 párrafos, las cursivas y el orden de las imágenes con el JSON. El cierre «— FIN —» procede de cuento.md. Se verificaron portada, despertar y despedida. Las dos imágenes interiores siguen a p21 de los capítulos II y V respectivamente.
- Se probaron navegación, historial, modo nocturno, aumento de letra, aislamiento, recarga y separación de la marca de novela. El progreso automático recuperó p13 del capítulo IV en móvil. Se abrieron los dos distritos, Autómatas y la biblioteca desde el final. Sin errores JS ni HTTP observados en estos recorridos. Quedan pendientes lectores de pantalla y dispositivos físicos.
- Capturas de la ficha en [móvil](capturas/pajaro-cuento-390.webp) y [escritorio](capturas/pajaro-cuento-1366.webp). Lectura nocturna en [móvil](capturas/pajaro-lectura-390.webp) y [escritorio](capturas/pajaro-lectura-1366.webp).
- Se contrastaron los ocho fragmentos de novelas a 320, 390, 768 y 1366 px, con navegación y ajustes. Se repitieron las pruebas de persistencia, bloqueo de almacenamiento y carrito con cambio de cantidad, totales, reapertura y eliminación sin pedidos.

## Validación de 3C.3

Chromium local con movimiento reducido y vistas de 320 × 568, 390 × 844, 768 × 1024 y 1366 × 800. Capturas del primer fragmento en [móvil](capturas/lector-390.webp) y [escritorio](capturas/lector-1366.webp).

- Se compararon los ocho textos con los datos originales. Se probaron enlaces directos de las cuatro novelas, Anterior, Siguiente, Atrás, Adelante, ambos temas, tamaños extremos, entrada con Intro y salida con Escape, foco visible y anchura sin desbordamiento. Sin excepciones JS ni respuestas HTTP de error observadas en esos recorridos.
- En escritorio, contraste calculado con colores CSS de texto y fondo base de 13,30:1 en claro y 13,26:1 en oscuro. Indicador y botones medidos por encima de 7:1.
- Se probaron guardado manual y automático, acceso desde biblioteca, visitas pasivas, datos antiguos, corruptos y fuera de rango, bloqueo de almacenamiento y recuperación tras recargar y reabrir Chromium con el mismo perfil. Con 40 bloques temporales, incluida una imagen, se conservó el bloque 12 al ampliar letra, cambiar orientación y retomar. No se publicaron datos de prueba.
- Carrito comprobado con una y dos unidades, totales, persistencia y eliminación sin pedidos. Quedan pendientes dispositivos físicos y lectores de pantalla.
- **Siguiente paso.** Esperar la aprobación de Jorge para integrar 3C.2 en develop y comenzar 3C.3. Pendientes las pruebas con lectores nuevos y la selección de cuentos.

## Validación de 3C.2

Chromium local a 320 × 568, 390 × 844, 768 × 1024 y 1366 × 800. Capturas comparables de la entrada y de la estantería antes y después.

- Se verificaron los doce recorridos desde las tres vistas de inicio, el menú, las cuatro sinopsis, el enlace comercial de cada obra, las ciudades y los fondos. Se comprobó la carga diferida de cubiertas y contracubiertas, el giro con ratón y teclado a 320 y 1366 px y el movimiento reducido en los cuatro tamaños.
- Se contrastaron los ocho fragmentos y sus encabezados con los datos originales. Pasaron las pruebas de historial, enlaces con parámetros y anclas, modo nocturno, guardado y recuperación. Sin acceso para continuar con datos ausentes, JSON ilegible o posiciones inválidas. Se simuló almacenamiento bloqueado a 320 y 1366 px.
- Se comprobaron las tarjetas de inicio y el carrito, incluidos cantidades, envío, totales, persistencia y eliminación. Sin pedidos ni errores JavaScript o HTTP observados en los recorridos finales. Las pruebas móviles son emuladas.

## Validación de 3C.1

Chromium local a 320 × 568, 390 × 844 y 1366 × 800. Se compararon capturas de portada y libros con movimiento reducido y se probó también el giro animado.

- En los nueve recorridos, el botón de lectura quedó visible sin desplazamiento y el salto a `saga.html#books` dejó el encabezado a la vista. Se verificaron selección, orientación de ambas ciudades, enlaces de entrada, vuelta a inicio, teclado y tráiler.
- Los 12 enlaces de fragmentos probados abrieron el texto esperado. Se comprobó el orden de tabulación, la altura mínima de 44 px, el avance, la vuelta, el guardado y la recuperación de la lectura y el modo nocturno.
- Se probaron catálogo, ficha, cantidades, límites, envío, totales, persistencia y eliminación del carrito sin tramitar pedidos. Sin errores JavaScript ni respuestas HTTP de error en los recorridos probados.
