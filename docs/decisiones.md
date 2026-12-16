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
