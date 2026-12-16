# Mapa inicial del proyecto

Inventario del ZIP original: 188 archivos, 15 páginas HTML, 11 hojas CSS, 41 archivos JavaScript y recursos WebP, JPG, SVG y WOFF.

- index.html: entrada; saga.html: libros; detalle.html: detalle; tienda.html: catálogo.
- ciudades.html, celesta.html, narveth.html, atlas.html: ciudades y cartografía.
- personajes.html, facciones.html, universo.html, periodicos.html, galeria.html: contenidos del universo.
- juegos.html y perfil.html: juegos y perfil.
- css/: estilos por áreas.
- datos/: atlas, enciclopedia, facciones, galería, lecturas, periódicos, personajes, productos, relaciones y universo.
- js/comun/: carrito, favoritos, mercado, estructura, navegación y visor.
- js/paginas/, js/personajes/, js/juegos/: lógica por ámbito.
- assets/: atlas, ciudades, fuentes con sus licencias, identidad, libros, merchandising, personajes y saga.

El inventario no demuestra que todos los flujos funcionen. No hay servidor o base de datos en el ZIP. Ejecutar localmente desde la raíz con python3 -m http.server 8000 y revisar en navegador.

## Flujo verificado en b07c6f7

El recuento en Git coincide con el inventario e incluye 121 archivos en assets/. Las páginas cargan scripts clásicos. El orden importa porque los módulos consumen objetos globales como `window.LHDD` y `LHDD_LECTURAS`. La cabecera y el pie se generan en `js/comun/estructura.js`.

- Inicio → `js/paginas/portada.js` sincroniza el parámetro ciudad, el emblema y el reparto. La rotación se define en `css/personalizacion.css`.
- Estantería → `js/paginas/libros.js` enlaza fichas por producto y muestras por número de libro. `js/paginas/lector.js` toma los fragmentos de `datos/lecturas.js`.
- Catálogo → `datos/productos.js` alimenta mercado, tienda, detalle y carrito. El perfil reúne pasaporte, logros, favoritos y pedidos de prueba.
- Almacenamiento por origen → `lhdd2:` para marcapáginas, ciudadano y progreso, `favorito:` por nombre, `lhdd-cart` para la cesta y `lhdd-v4-effects` para efectos de ciudad. Cambiar navegador, puerto o dominio puede dar la impresión de pérdida de datos.

## Lector desde la fase 1B

En `saga.html?libro=2&fragmento=2#v2-reader` ambos índices empiezan en 1. Omitir fragmento abre el primero. Las pestañas, los controles de página y la recuperación actualizan el historial. Al volver con Atrás o Adelante se reconstruye la vista desde la URL sin añadir entradas. Se conserva `lhdd2:bookmark` con índices bi y pi desde cero.

Para repetir la prueba principal, abrir el enlace del I, seleccionar II, avanzar y guardar. Pulsar «Leer fragmento» del I en la estantería. Debe verse I (1/2), Atrás debe recuperar II (2/2) y Adelante debe mostrar I (1/2). Continuar lectura y recargar deben mantener II (2/2).

## Carga de imágenes desde la fase 2

`LHDD.nearViewport` ejecuta una acción una vez por elemento al aproximarse a la pantalla (180 px de margen vertical, 120 en galería). Si falta IntersectionObserver se ejecuta de inmediato. La galería desconecta la observación previa al filtrar. Las contraportadas se piden con el foco o el puntero y el giro espera la carga. El carrusel conserva el primer fondo en HTML, espera la decodificación del siguiente y suspende el temporizador fuera de pantalla.
