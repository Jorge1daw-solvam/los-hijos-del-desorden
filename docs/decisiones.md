# Decisiones y límites

## Confirmado por Jorge para la fase 0

- La lectura juvenil guía las prioridades. Mantener el universo, las ilustraciones, los cuatro libros y la identidad de ambas ciudades.
- Conservar HTML, CSS y JavaScript. Juegos sencillos y complementarios. Sin motores nuevos, infraestructura comercial ni cobros.
- Solo organización, configuración de desarrollo y documentación. Sin cambios funcionales, despliegue ni integración en main. El paso a la siguiente fase requiere aprobación.

## Fase 1A aprobada por Jorge

Corregir el contraste de los fragmentos en ambos modos y comprobar los cuatro libros en móvil y escritorio.

## Fase 1B aprobada por Jorge

Sincronizar el lector con los enlaces y el historial, revisar los marcapáginas y mejorar avisos y accesibilidad del modo nocturno.

## Organización propuesta

Se creó develop desde main. Se propone reservar main para versiones estables y develop para integrar trabajo revisado. Crear desde develop una rama por tarea, con nombres como `feat/nombre`, `fix/nombre` o `docs/nombre`. Revisar diferencias y pruebas antes de integrar. No se han creado ramas de ejemplo ni configurado protecciones remotas.

El orden del [plan](roadmap.md), la presentación de los cuentos y cualquier cambio en la visibilidad de la tienda o los juegos quedan a decisión de Jorge.

## Integración y fase 2

Jorge aprobó integrar las correcciones 1A y 1B en develop y comenzar la optimización de rendimiento.

## Fase 3

Jorge aprobó la integración de la fase 2 y continuar con la revisión de accesibilidad, navegación y experiencia de lectura.

## Integración de 3A y 3B

Se integran en develop la accesibilidad y la navegación móvil. La fase 3C comienza con una revisión editorial y visual. El diseño y la selección de cuentos quedan pendientes de acuerdo con Jorge.

## Dirección editorial aprobada por Jorge · 3C.1

- La literatura juvenil ocupa el primer plano. Ciudades, personajes, juegos y tienda complementan la lectura. Conservar una composición steampunk limpia, sin añadir controles innecesarios.
- Combinar la portada inmersiva y el acceso directo a la biblioteca. Mantener el emblema interactivo y las vistas neutral, Celesta y Nárveth. En las tres, «Comienza a leer» lleva provisionalmente a `saga.html#books` para elegir novela. Esta decisión sustituye la propuesta de abrir directamente el primer fragmento.
- En inicio, destacar «Leer fragmento» antes del precio. Conservar la presentación de la saga, el acceso a las ciudades y el tráiler como acción complementaria.

La dirección futura incluye una biblioteca de novelas y cuentos completos, con cuentos de protagonistas e historias independientes. El lector híbrido será vertical en móvil y se inspirará en un libro abierto en pantallas amplias. También habrá una sección «Sobre el autor». La implementación de estas ideas queda fuera de 3C.1. La integración en develop y el inicio de 3C.2 requieren aprobación de Jorge.

## Biblioteca editorial · 3C.2

Jorge aprobó integrar 3C.1 en develop en la referencia `75c5000`. La biblioteca ocupa la misma ruta `saga.html`. La estantería y la sala de lectura preceden al recorrido por las ciudades. El menú principal dice «Biblioteca». Las fichas conservan los precios y formatos. En la biblioteca se accede a ellas por cubierta, título o «Ver detalles».

El lector obtiene los nombres de las novelas de `LHDD.market.novels`. Se mantiene el marcapáginas local `lhdd2:bookmark` con los índices de libro y fragmento `{bi, pi}` desde cero. Para conservar los enlaces antiguos y el progreso, mantener el orden de las cuatro novelas y sus muestras. Los accesos para continuar solo se ofrecen con una posición válida.

### Incorporación posterior de cuentos

Cuando Jorge apruebe los textos completos, añadir una sección «Cuentos» junto a las novelas en la misma página. Usar el atributo existente `data-nav-label` para su acceso. Incluir cuentos de protagonistas e historias independientes, con títulos y textos aprobados. Mantener sus datos separados de los productos y de los índices de novelas. Definir los identificadores y la recuperación de lectura al disponer del material. Hasta entonces se omiten la sección, su enlace y cualquier tarjeta provisional.

## Lector híbrido · 3C.3

Jorge aprobó la integración de 3C.2 y el desarrollo de 3C.3. Se mantiene una sola muestra en el DOM. Desde 960 px la cubierta de catálogo y el título ocupan la izquierda y el texto fluye a la derecha. En móvil se omite la cubierta. El modo sin distracciones usa CSS y se puede abandonar con Escape o el botón de salida.

### Persistencia local

- `lhdd2:bookmark` conserva la marca manual y `lhdd2:reading` el último avance. Ambas admiten `{version:2, work:16, bi:0, pi:0, block:0}`. Se resuelve la novela por ID de catálogo. Los índices empiezan en cero. Se conserva bi para versiones anteriores. Cada fragmento se identifica por su ordinal pi dentro de la obra y block indica el párrafo o ilustración. Mantener el orden de las muestras. La marca antigua `{bi, pi}` abre el primer bloque.
- «Continuar lectura» usa el avance válido o, en su ausencia, la marca manual. Guardar a mano actualiza ambos. Elegir una muestra, navegar entre fragmentos o recuperar una posición actualiza solo el avance. El desplazamiento con rueda, gesto táctil o teclas registra el bloque central tras 350 ms de pausa. Se completa el guardado pendiente al ocultar o abandonar la página. Cargar una URL por sí solo conserva los datos.
- `lhdd2:reader` guarda dark (booleano) y size (índice de 0 a 5, de 1 a 2 rem). La vista sin distracciones es temporal. Se descartan posiciones ilegibles o inválidas. Los fallos de escritura se indican en la sala.
- El renderizador acepta una cadena o una lista de párrafos e imágenes con src, alt, width y height. Para cuentos aprobados, usar identificadores propios de obra y sección independientes del catálogo y reutilizar el renderizado por bloques. El punto de retorno tiene precisión de bloque, no de palabra.

## Cuentos editoriales · 3C.4A

La colección «Historias entre vapor y hollín» se genera antes de la navegación compartida. Si el catálogo está vacío no se muestra la sección ni su enlace. No se crean fichas provisionales.

Cada entrada de `LHDD_CUENTOS` en `datos/cuentos.js` contiene id (slug estable), name, synopsis, city, minutes, cover y chapters. Cada capítulo incluye id, title y blocks en orden editorial. Se conservan los ID de bloque del paquete. Un bloque puede ser texto literal, un párrafo con text e italic o una imagen con src, alt, width y height, como la cubierta. Agrupar recursos por cuento en `assets/cuentos/<id>/`. Los enlaces finales opcionales se agrupan por id en `LHDD_ENLACES_CUENTOS`.

El lector comparte ajustes con las novelas. Acepta `saga.html?cuento=<id>&capitulo=<id>#v2-reader` y omite capitulo para el primero. Cada tarjeta ofrece continuar su cuento. Las claves locales `lhdd2:story:<id>:reading` y `lhdd2:story:<id>:bookmark` contienen {version: 1, story, chapter, block, blockId}. Se prioriza blockId cuando existe y se admiten las posiciones anteriores por índice. Story y chapter son identificadores de texto y block es el índice desde cero. El guardado de novelas sigue separado.

## Colección completa · 3C.4B

La estantería sigue el orden del catálogo. La ruta que faltaba y El turno de las calderas preceden a El pájaro de cobre. El prototipo se usó como referencia visual. Las tarjetas ocupan tres columnas desde 641 px y una columna con cubierta lateral en móvil. El índice comparte los controles de navegación del lector y muestra el capítulo activo en pantallas estrechas.

Se mantienen los ID originales y las claves de guardado de 3C.4A. Las imágenes de La ruta que faltaba siguen a III/p15 y V/p04. Las de El turno de las calderas siguen a II/p13 y IV/p16. Cada obra tiene sus propios enlaces al atlas y al archivo correspondiente. Para ampliar el catálogo, revisar también el subtítulo de la colección.
