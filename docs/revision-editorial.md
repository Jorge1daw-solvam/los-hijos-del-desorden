# Fase 3C · Del inicio a la primera lectura

**Propuesta para Jorge, pendiente de aprobación.** Revisión de develop en f8827cd. La pregunta es qué puede hacer alguien que llega por primera vez y quiere probar una historia.

## Qué ve quien llega

El título, el lema «El vapor une. El humo divide.» y el emblema presentan con claridad el conflicto entre dos ciudades. Las dos acciones visibles son «Explorar la saga» y «Ver tráiler». La primera abre una segunda presentación que destaca los viajes a Celesta y Nárveth. Para leer desde ahí hay que identificar «Sala de lectura» en la navegación secundaria o bajar hasta los libros.

En inicio ya hay un enlace directo en cada tarjeta. La portada del libro, su título y el precio llevan a la ficha comercial. La sinopsis está oculta visualmente y el enlace de lectura aparece después del precio. En el móvil de 390 px, el precio se muestra a 16 px en negrita y «Leer fragmento» a 14 px con una altura táctil de 32 px.

| Ventana | Inicio del botón «Explorar la saga» | Primer «Leer fragmento» | Inicio del párrafo al llegar al lector |
|---|---:|---:|---:|
| 320 × 568 | 262 px | 1.072 px | 457 px |
| 390 × 844 | 280 px | 1.165 px | 458 px |
| 1366 × 800 | 493 px | 1.318 px | 470 px |

Distancias verticales medidas desde el borde superior de la ventana en Chromium local, tras cargar las fuentes, con movimiento reducido. Las dos primeras columnas se midieron sin desplazar inicio. La última se midió después del salto a la sala. A 320 × 568 solo quedan 111 px de alto para comenzar a leer. Los resultados describen la interfaz, sin atribuir preferencias a lectores reales.

## Qué se probó

En cada tamaño, abrir inicio con almacenamiento nuevo y activar «Leer fragmento» en cada tarjeta. Los 12 recorridos mostraron el texto esperado de datos/lecturas.js sin exigir pasaporte, compras ni juegos. Para el primer libro también se comprobó el acceso desde «Explorar la saga» → «Sala de lectura» y desde la cubierta → ficha → «Leer fragmento». No se observaron excepciones JavaScript ni errores HTTP. Se revisaron capturas de las tres portadas de inicio y de la estantería y sala a 390 px.

| Novela | Título de la muestra |
|---|---|
| La Revuelta de los Nadie | La brújula imposible |
| El Corazón de Nárveth | El latido bajo las calderas |
| Donde Arde el Cielo | Un cielo dividido |
| El Último Firmamento | El horizonte por escribir |

La sala identifica el volumen por número y muestra el título de la muestra. Si alguien recibe un enlace compartido, le falta el nombre de la novela a la que pertenece.

## Cambios propuestos por orden

| Prioridad | Cambio y criterio para comprobarlo | Impacto | Dificultad | Archivos |
|---|---|---|---|---|
| Alta | Sustituir «Explorar la saga» por «Leer un fragmento» en el botón dorado, con destino a `saga.html?libro=1#v2-reader`. Mantener «Ver tráiler», el emblema y «La saga» en el menú. Comprobar que ambos botones caben a 320 px y que la primera muestra abre con un toque o Enter. | Alto | Baja | index.html, css/inicio.css |
| Alta | Identificar la obra en la línea existente del lector, por ejemplo «La Revuelta de los Nadie · 1/2», y conservar «La brújula imposible» como título. Usar el nombre del catálogo y comprobar los cuatro enlaces, las pestañas y Continuar lectura. | Alto | Baja | js/paginas/lector.js, js/comun/mercado.js como fuente |
| Media | Colocar «Leer fragmento» antes del precio en la estantería y darle 44 px de altura táctil. Mantener el enlace de la cubierta a su ficha. Verificar los dos libros por fila y el orden de tabulación en móvil. | Alto | Baja | js/paginas/libros.js, css/mercado.css, css/personalizacion.css |
| Media | Mostrar «Tienda de prueba. Sin cobros ni envíos.» al entrar al catálogo y antes de tramitar la cesta, también si se llega desde una ficha. El aviso actual de entrega llega después de esa acción. | Medio | Baja | tienda.html, js/comun/carrito.js, css/mercado.css |

El primer cambio ocupa el espacio de un botón existente. A cambio se pierde el acceso destacado a la presentación general. Si se prefiere conservarlo, una alternativa es enlazar «Explorar la saga» a la estantería de inicio. Esa variante facilita elegir volumen, pero requiere una segunda acción para empezar a leer.

## Cuentos y actividades

El lector contiene ocho fragmentos de cuatro novelas. No se encontró una colección independiente de cuentos en las páginas, datos y scripts revisados. Conservar los fragmentos como muestras. Cuando Jorge confirme un cuento y su texto publicable, proponer un acceso «Cuentos» junto a los libros con título y una breve presentación aprobada. Evitar una sección vacía y no reutilizar las misiones como cuentos.

Mantener juegos, personajes y perfil como opciones de exploración. El emblema ya ofrece una segunda vía para descubrir la historia. No hay evidencia de que eliminar actividades mejore la lectura.

## Validación pendiente con lectores nuevos

Proponer a cada participante dos tareas sin señalar botones. «Quieres saber si te interesa la primera novela. Encuentra y lee el comienzo». Después, «¿De qué libro es este texto y cómo volverías a él?». Registrar de forma anónima la primera elección, si encontró la muestra sin ayuda, si pasó por la tienda y si identificó la novela. Comparar la portada actual y la variante aprobada con las mismas tareas. No se han realizado sesiones con participantes.
