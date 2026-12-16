# Auditoría inicial · b07c6f7

## Diagnóstico

La web ya permite descubrir cuatro novelas, leer dos fragmentos por volumen y explorar un universo amplio. La mayor barrera está en la propia lectura. El texto se confunde con el papel y un enlace puede mostrar otro volumen. Conviene resolver ambos problemas antes de ampliar contenidos. El [plan](roadmap.md) recoge prioridades, impacto, dificultad y archivos.

Conviene conservar el emblema como entrada narrativa, los retratos y expedientes, la cartografía, la estantería con muestras, los marcapáginas y la exploración opcional. El reparto cambia con la ciudad y conecta lugares con personajes sin exigir conocer el canon.

## Errores confirmados en Chromium

1. **Alta · Contraste diurno.** Abrir `saga.html?libro=1#v2-reader`. En el párrafo de 20 px, el estilo global de `css/base.css` (105) fija #d0bea0 sobre papel #eadcc0 de `css/componentes.css` (262–284). El párrafo no hereda el tono oscuro del artículo. La luminancia relativa de los colores computados da 1,34:1, por debajo de 4,5:1 para texto normal. En modo nocturno se midió 9,44:1.
2. **Alta · Muestra equivocada.** En esa URL, seleccionar Libro II, avanzar, guardar y pulsar «Leer fragmento» del I en la estantería. Se mantiene «Volumen 2 · 2/2» con libro=1. La consulta se lee solo al iniciar y las pestañas no actualizan la URL (`js/paginas/lector.js`, 8–22 y 36–42, y `libros.js`, 32). El enlace al mismo documento no reinicia el lector. Compartir la URL tampoco refleja el volumen visible.
3. **Media · Orientación accesible.** Atlas, ciudades, facciones, galería, juegos, perfil, periódicos y universo carecen de h1 en el DOM. El botón nocturno cambia la clase sin indicar su estado mediante aria-pressed. Esto dificulta identificar la página y el modo activo con ayudas técnicas. No se evaluó conformidad WCAG completa.

## Riesgos y experiencia de uso

- **Alta · Peso inicial.** En contextos nuevos a 360 × 800, 1,7 s tras la carga sin desplazamiento, la suma de encodedBodySize de recursos fue 11,09 MB en inicio, 9,93 MB en saga y 11,95 MB en galería. Son muestras locales de bytes, no tiempos de carga móvil. La portada declara fondos de ambas ciudades y la estantería solicita portadas y contraportadas. Medir qué imágenes se ven antes de aplazar descargas. assets/ ocupa unos 39 MiB en disco.
- **Media · Descubrimiento.** La primera invitación ofrece explorar la saga o ver el tráiler. Más abajo, cada libro reparte la atención entre ficha, precio y fragmento. Los cuentos no tienen una entrada específica identificable en las páginas revisadas. Probar si un lector nuevo encuentra una muestra sin pasar por tienda. Confirmar con Jorge qué cuentos están disponibles antes de proponer su publicación.
- **Media · Distracciones.** Las categorías de mercancía, el flujo de entrega de prueba, los pedidos, XP y misiones compiten por tiempo de exploración. El aviso de compra de prueba aparece en el paso de entrega. Valorar aclararlo antes y mantener estas actividades opcionales. No hay evidencia de abandono ni pruebas con adolescentes.
- **Media · Persistencia.** Los favoritos dependen del nombre del producto. Un cambio editorial podría romper su enlace. El perfil guarda alias y progreso en el dispositivo y no comprueba el resultado de save al emitir el pasaporte. En equipos compartidos conviene explicar el alcance local y usar seudónimos. No se simuló almacenamiento bloqueado.
- **Baja · Mantenimiento.** Hay dos implementaciones de expedientes y ramas para productos y personas en `js/paginas/archivo-local.js`, cuyo registro actual solo usa archive. Antes de unificar código, comparar las fichas de portada, personajes y universo. No hay motivo para introducir un motor de juegos ni migrar la web.

## Evidencia y cobertura

Servidor Python limitado a 127.0.0.1, Chromium automatizado con Playwright en perfiles temporales. Sin dependencias nuevas. Para repetir, seguir el [arranque local](../README.md) y usar los recorridos siguientes.

| Área | Comprobación realizada |
|---|---|
| Páginas y enlaces | 15 páginas a 1366 × 800 y 360 × 800. Sin desbordamiento horizontal del documento, imágenes sin atributo alt, excepciones JS no capturadas ni respuestas HTTP de error observadas al iniciar. Se comprobaron 57 combinaciones internas de ruta y ancla en enlaces renderizados, sin destinos ausentes. Se excluyeron parámetros de consulta de ese recuento. El menú móvil se abrió en inicio. |
| Inicio | Dos activaciones con Enter cambiaron a Nárveth y Celesta. Se comprobaron URL, título, enlace de ciudad y giro calculado de 180° y 0°. Queda por validar visualmente la orientación de la ilustración y el recorte. |
| Lectura | Se reprodujeron los dos errores de lectura. Tras recargar, recuperar devolvió el segundo fragmento del II. Se alternó a modo nocturno. |
| Narrativa y juegos | Se abrió el primer expediente en personajes, se pulsó Jardines Altos en el atlas y se giró el conducto 1 de horizontal a vertical. No se verificaron todas las fichas, exactitud cartográfica, finales ni puntuaciones. |
| Tienda y perfil | Desde tienda se guardó como favorito La Revuelta de los Nadie y se abrió su ficha. Se añadió tapa blanda, se recargó y se aumentó de 1 a 2. Subtotal 39,80 € más envío 3,95 €, total 43,75 €. Eliminar dejó la cesta vacía y el favorito apareció en perfil. El pasaporte de prueba persistió tras recargar. Sin confirmar pedidos. |

Quedan sin probar otros navegadores, móviles físicos, lector de pantalla, recorrido completo de foco, audio, variantes comerciales, enlaces generados tras cada interacción y recursos diferidos fuera de las rutas visitadas. Los 41 scripts pasaron `node --check`. No se encontró una suite automatizada propia.

## Repositorio y agentes

- Copia nueva de Jorge1daw-solvam/los-hijos-del-desorden. Solo main remota al inicio. Historial de cuatro commits desde 0be783e hasta b07c6f7. Sin pendientes ni ignorados locales en esta copia. Se verificaron reglas de exclusión para entornos, claves, registros y node_modules. La búsqueda por patrones de claves privadas, tokens y contraseñas en los cuatro commits solo señaló variables de juego y de interfaz. No garantiza ausencia de secretos.
- Validación conjunta con tomllib de 58 TOML únicos con name, description y developer_instructions no vacíos. Nueve perfiles iniciales y 49 incorporados en 61fe3cc. Quince desactivan shell_tool, opción reconocida por Codex CLI 0.172.0-alpha.2. No asignarles pruebas de terminal que requieran esa herramienta.
- Un subagente con función de QA revisó estáticamente el lector. La prueba dinámica se hizo por separado. Sin errores estructurales detectados. No se verificó la carga automática de cada perfil ni la disponibilidad de recursos externos de Claude Code. Véase [procedencia y licencia](agentes.md).

## Fase 2 · Carga inicial

Comparación de f7ea8ff y 093f009 con Chromium y servidor HTTP local. Una navegación por combinación en un contexto nuevo sin caché, sin desplazamiento ni interacción. Medición 1,7 s después del evento load, antes de la rotación automática. Suma de encodedBodySize de entradas resource, en MB decimales, sin HTML principal ni cabeceras. Las reducciones se calcularon antes de redondear.

| Página | Ventana | MB antes | MB después | Reducción | Recursos antes → después |
|---|---|---:|---:|---:|---:|
| Inicio | 360 × 800 | 11,09 | 3,47 | 68,8 % | 50 → 36 |
| Saga | 360 × 800 | 9,93 | 2,29 | 76,9 % | 40 → 29 |
| Galería | 360 × 800 | 11,95 | 3,00 | 74,9 % | 39 → 27 |
| Inicio | 1366 × 800 | 11,09 | 4,87 | 56,1 % | 50 → 38 |
| Saga | 1366 × 800 | 9,99 | 1,01 | 89,9 % | 41 → 28 |
| Galería | 1366 × 800 | 16,59 | 8,02 | 51,7 % | 53 → 33 |

Para repetir, aplicar el mismo procedimiento en cada revisión y evaluar en el navegador al terminar la espera.

```js
performance.getEntriesByType('resource').reduce((total, entry) => total + entry.encodedBodySize, 0)
```

La primera fila de portadas está más cerca del borde inferior en la vista estrecha de Saga. Por ello se descargan dos portadas antes que en escritorio. La galería de escritorio muestra diez imágenes inicialmente y aún consume 8 MB. Los recursos se solicitan al explorar el resto de la página. Este ensayo no mide tiempos reales en una red móvil ni el consumo total de una sesión. Una primera interacción puede esperar a la red.

En ambas ventanas se comprobaron selección de ciudades con teclado, retratos, enlaces ilustrados, cuatro fondos manuales, carga de contraportadas por foco o puntero, sección de novedades y galería (98 entradas, primera y última imagen, filtro, búsqueda y visor). Sin errores HTTP ni excepciones observadas en esos recorridos. En escritorio se verificaron también el avance automático, la rotación del libro, la preferencia de movimiento reducido y el funcionamiento de Saga sin IntersectionObserver. Pasaron las pruebas del lector y sus 32 comprobaciones de contraste. Los 41 scripts pasaron node --check.

## Fase 3A · Accesibilidad con teclado

Se corrigieron los ocho encabezados ausentes de la auditoría inicial. En seis páginas se promovió el título visible. En juegos y perfil se añadió un título para tecnologías de asistencia que agrupa varias secciones sin repetir el rótulo en pantalla. El inicio conserva el nombre de la saga en el árbol de accesibilidad al seleccionar una ciudad.

### Pruebas que se pueden repetir

En Chromium, con movimiento reducido y ventanas de 360 × 800 y 1366 × 800, se comprobaron los siguientes recorridos.

- Abrir cada uno de los 15 HTML. Hay un único encabezado de nivel 1 accesible. El primer Tab llega a «Saltar al contenido» y Enter enfoca el elemento main.
- Desplegar Universo con Enter. Tab alcanza su primer enlace. Escape devuelve el foco al resumen y, en móvil, otro Escape cierra el menú principal y enfoca su botón.
- Abrir con Enter el tráiler, carrito, atlas ampliado, archivo de Nárveth, expediente de facciones, expediente de personajes y visor de galería. Comprobar el nombre del diálogo y el foco interior. Escape devuelve el foco al control de origen. En personajes, ampliar la imagen y cerrar primero el visor devuelve el foco a «Ampliar imagen».
- En la galería activar «Siguiente» con Enter y pulsar flecha derecha. Se llega a la tercera obra de 98 sin perder el foco del botón. En el expediente de facciones, abrir un personaje relacionado y comprobar que el foco vuelve al botón de cierre del nuevo expediente.
- En juegos, iniciar la prueba y usar Tab y Enter para elegir la primera respuesta tres veces. Se enfoca cada pregunta y después el resultado de Celesta. Otro Tab alcanza «Explorar mi ciudad».

Sin excepciones JavaScript ni errores HTTP observados en estos recorridos. Se repitieron las comprobaciones funcionales de imágenes de la fase 2. Se comprobó el ancho del documento a 320, 390, 768, 981 y 1024 px sin detectar desbordamiento horizontal inicial. Esta revisión no certifica el cumplimiento de WCAG. Quedan por validar el anuncio real con lector de pantalla, los dispositivos físicos y los demás recorridos de juego.

## Fase 3B · Navegación móvil

En perfil a 568 × 320, el menú arrancaba a 116 px y ocupaba otros 250 px. Su borde inferior sobrepasaba la pantalla en 46 px. Ahora comienza bajo la barra a 70 px y termina a 320 px. Antes también reaparecía abierto al pasar de móvil a escritorio y volver. El cambio de diseño a 980 px limpia el estado del menú. El atlas ampliado en esa misma ventana tenía 92 px de desplazamiento vertical adicional en el diálogo. Tras el ajuste, solo el plano necesita desplazamiento.

### Comprobaciones en Chromium

- Abrir y cerrar el menú táctil en las 15 páginas a 320 × 568, 568 × 320 y 844 × 390. En las 45 combinaciones el menú quedó dentro de la altura disponible y el documento no desbordó horizontalmente.
- Con emulación táctil y movimiento reducido, alternar 320 × 568, 390 × 844 y 768 × 1024 con sus respectivas orientaciones horizontales. Partir de perfil, desplegar Universo y entrar en Atlas. Al cruzar a escritorio y volver, el menú se mantuvo cerrado hasta abrirlo de nuevo.
- Ampliar el mapa, alcanzar el 125 %, girar, alternar la leyenda, ajustar, tocar un punto y cerrar. En personajes, abrir el primer expediente, seleccionar Vestuario, girar y comprobar la selección antes de pasar a Relaciones y cerrar.
- Añadir La Revuelta de los Nadie en tapa blanda, subir a dos unidades, comprobar 43,75 € con envío, girar y eliminar. Se verificó la cesta vacía en el almacenamiento local y el acceso a pedidos desde el menú personal. Sin confirmar pedidos.
- Se repitieron los recorridos de teclado de 3A a 360 y 1366 px y la comprobación de ancho a 320, 390, 768, 981 y 1024 px. Sin errores HTTP ni excepciones JS observados en los recorridos táctiles principales.

Los controles de zoom y cantidad tienen objetivos de 44 × 44 px. Los iconos de cabecera conservan alturas de 44 px y anchos de 38 a 44 px según el espacio. Los puntos cartográficos tienen un mínimo de 26 px para respetar la separación del mapa. La emulación no sustituye pruebas en dispositivos físicos, con las barras móviles de Safari ni con lectores de pantalla.
