# Estado de Los Hijos del Desorden

**Fases 1A y 1B aprobadas e integradas en develop** desde `fix/navegacion-lector` (8025cf6). La fase 2 está autorizada.

La prioridad es que lectores de 12 a 18 años descubran y lean historias. Hay 15 páginas HTML con estilos en css/, datos en datos/, lógica en js/ y recursos en assets/. El [mapa](arquitectura.md) explica el recorrido desde el emblema a ciudades, personajes, atlas, cuatro libros y muestras. También hay juegos, tienda de prueba y perfil local.

- **Hecho.** Se corrigieron contraste, navegación, recuperación, avisos y estado accesible del modo nocturno. En Chromium a 360 × 800 y 1366 × 800 se validaron los cuatro libros, los dos fragmentos, Atrás y Adelante, recarga, marcapáginas, escritura bloqueada y el botón nocturno con Enter. Las 32 mediciones de contraste siguen superando 4,5:1. Sin pruebas en dispositivos físicos ni con lector de pantalla.
- **Aprobado.** Conservar tecnología, canon e identidad. Alcance y límites en [decisiones](decisiones.md).
- **Abierto.** Ocho páginas sin h1 y carga inicial elevada. No se identificó un catálogo específico de cuentos. Véanse [pruebas y límites](auditoria.md).
- **Siguiente paso.** Medir y optimizar la carga inicial de inicio, saga y galería según el [plan](roadmap.md). Mantener main intacta.
