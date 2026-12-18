# Plan propuesto para revisión

Fases 0, 1A, 1B, 2, 3A, 3B, 3C.1 y 3C.2 completadas. Los siguientes pasos requieren aprobación. La dificultad es relativa al código existente. Los [hallazgos](auditoria.md) justifican el orden.

| Fase y prioridad | Tarea y criterio de aceptación | Impacto | Dificultad | Archivos principales |
|---|---|---|---|---|
| 1A · Completada | Corregir el color del párrafo del lector. Medir al menos 4,5:1 en ambos modos y comprobar los cuatro libros en móvil y escritorio. | Alto, permite leer la muestra | Baja | css/componentes.css, revisar css/base.css |
| 1B · Completada | Sincronizar pestañas, enlace de fragmento, historial y recuperación. Probar I → II → enlace I, recarga y Atrás. Actualizar avisos y estado accesible del modo nocturno. | Alto, evita abrir otro volumen | Media | js/paginas/lector.js, saga.html |
| 2 · Completada | Medir las solicitudes iniciales y diferir recursos fuera de vista. Repetir la medición en frío y conservar giro, fondos y portada visibles. | Alto en conexiones móviles | Media | index.html, css/inicio.css, js/paginas/libros.js, js/paginas/galeria.js, js/paginas/fondos-saga.js |
| 3A · Completada | Revisar encabezados, foco, teclado y movimiento reducido. Verificar un título principal claro por página y retorno del foco al cerrar fichas. | Alto para navegación asistida | Media | HTML de las páginas afectadas, js/comun/visor-imagenes.js, js/personajes/expedientes.js, js/juegos/juegos-originales.js |
| 3B · Completada | Revisar navegación móvil, cambio de orientación, zonas táctiles y uso del menú en pantallas bajas. | Alto para uso móvil | Media | js/comun/navegacion.js, css/personalizacion.css, css/atlas.css, css/personajes-archivo.css, css/mercado.css |
| 3C.1 · Integrada | Acceder a la estantería de la saga desde las tres vistas. Priorizar el fragmento sobre el precio en inicio y conservar exploración y tráiler. | Alto para la primera lectura | Baja | index.html, css/inicio.css, js/paginas/portada.js, js/paginas/libros.js |
| 3C.2 · Integrada | Biblioteca en saga.html. Elegir entre cuatro novelas, consultar la ficha o continuar una muestra guardada. Verificar los enlaces anteriores y la identidad de la obra. | Alto para la lectura | Media | saga.html, css/biblioteca.css, js/comun/estructura.js, js/paginas/libros.js, js/paginas/lector.js, js/paginas/fondos-saga.js |
| 3C.3 · Pendiente de aprobación | Lector híbrido, ajustes, modo sin distracciones y recuperación por bloque. | Alto para la lectura | Media | saga.html, css/lector.css, js/paginas/lector.js |
| 3C.4A · Incluida en 3C.4B | El pájaro de cobre integrado en la rama y cotejado con el paquete editorial. | Alto para la lectura | Media | saga.html, datos/cuentos.js, js/paginas/cuentos.js, js/paginas/lector.js |
| 3C.4B · Pendiente de aprobación | Tres cuentos y quince capítulos en la estantería y el lector compartido. | Alto para la lectura | Media | saga.html, datos/cuentos.js, css/biblioteca.css, js/paginas/lector.js |
| 3C · Propuestas pendientes | Probar el acceso a un fragmento desde inicio con lectores nuevos. Aclarar el carácter de prueba antes del trámite y comprobar que jugar o registrarse sea opcional. | Alto para el objetivo editorial | Baja para evaluación | index.html, saga.html, datos/lecturas.js, tienda.html, js/comun/carrito.js |
| 4 · Media | Probar guardado bloqueado y favoritos tras cambios de título. Diseñar compatibilidad con los datos anteriores si se adoptan identificadores estables. | Medio, protege progreso local | Media | js/comun/favoritos.js, js/comun/mercado.js, js/paginas/perfil.js |
| 4 · Baja | Comparar expedientes y ramas sin uso antes de simplificar. Revisar atlas y minijuegos existentes sin ampliar mecánicas. | Medio para mantenimiento | Media | js/personajes/, js/paginas/archivo-local.js, js/paginas/atlas.js, js/juegos/ |

La [revisión editorial](revision-editorial.md) documenta el punto de partida. Las [decisiones aprobadas](decisiones.md) concretan el destino de lectura y el alcance de la biblioteca. Esperar la aprobación de Jorge antes de fusionar ramas o avanzar más allá de 3C.4B.

## Dirección futura aprobada, con orden y alcance por concretar

- Ampliar la colección cuando haya nuevos textos aprobados. Respetar los enlaces y marcapáginas de las novelas.
- Sección «Sobre el autor».
