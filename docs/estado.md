# Estado de Los Hijos del Desorden

**Fase 3C.1 pendiente de aprobación** en `feat/portada-editorial`. Revisión funcional `7677f01`. Develop incorpora solo la documentación de la revisión editorial por avance rápido hasta `54423c0`. Main sigue en `b07c6f7`.

La prioridad es que lectores de 12 a 18 años descubran y lean historias. Hay 15 páginas HTML con estilos en css/, datos en datos/, lógica en js/ y recursos en assets/. El [mapa](arquitectura.md) explica el recorrido desde el emblema a ciudades, personajes, atlas, cuatro libros y muestras. También hay juegos, tienda de prueba y perfil local.

- **Hecho.** «Comienza a leer» abre la estantería de la saga desde inicio, Celesta y Nárveth. La acción secundaria permite explorar la saga o entrar en la ciudad. En las tarjetas de inicio se puede leer antes de consultar el precio.
- **Aprobado.** Conservar tecnología, canon e identidad. Alcance y límites en [decisiones](decisiones.md).
- **Abierto.** Falta validar con lectores de pantalla y dispositivos físicos. Galería carga 8,02 MB en escritorio. No se identificó un catálogo específico de cuentos.
- **Siguiente paso.** Esperar la aprobación de Jorge para integrar en develop y comenzar 3C.2. Quedan pendientes las pruebas con lectores nuevos y la selección de cuentos.

## Validación de 3C.1

Chromium local a 320 × 568, 390 × 844 y 1366 × 800. Se compararon capturas de portada y libros con movimiento reducido y se probó también el giro animado.

- En los nueve recorridos, el botón de lectura quedó visible sin desplazamiento y el salto a `saga.html#books` dejó el encabezado a la vista. Se verificaron selección, orientación de ambas ciudades, enlaces de entrada, vuelta a inicio, teclado y tráiler.
- Los 12 enlaces de fragmentos probados abrieron el texto esperado. Se comprobó el orden de tabulación, la altura mínima de 44 px, el avance, la vuelta, el guardado y la recuperación de la lectura y el modo nocturno.
- Se probaron catálogo, ficha, cantidades, límites, envío, totales, persistencia y eliminación del carrito sin tramitar pedidos. Sin errores JavaScript ni respuestas HTTP de error en los recorridos probados.
