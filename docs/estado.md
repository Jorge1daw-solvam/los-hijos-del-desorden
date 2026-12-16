# Estado de Los Hijos del Desorden

**Fase 1A terminada en `fix/contraste-lector` desde `develop` (b4c4bfd).** Revisión funcional `dd3bbef`. Pendiente de integración. La fase 1B requiere aprobación.

La prioridad es que lectores de 12 a 18 años descubran y lean historias. Hay 15 páginas HTML con estilos en css/, datos en datos/, lógica en js/ y recursos en assets/. El [mapa](arquitectura.md) explica el recorrido desde el emblema a ciudades, personajes, atlas, cuatro libros y muestras. También hay juegos, tienda de prueba y perfil local.

- **Hecho.** Tras la auditoría inicial se corrigió el contraste del lector. En Chromium se comprobaron los dos fragmentos de cada uno de los cuatro libros en ambos modos a 360 × 800 y 1366 × 800. Las 32 combinaciones superaron 4,5:1 sin desbordamiento horizontal del lector. Se verificó el texto contra datos/lecturas.js. No se usaron dispositivos físicos.
- **Aprobado.** Conservar tecnología, canon e identidad. Alcance y límites en [decisiones](decisiones.md).
- **Abierto.** Volumen desincronizado con el enlace, ocho páginas sin h1 y carga inicial elevada. No se identificó un catálogo específico de cuentos. Véanse [pruebas y límites](auditoria.md).
- **Siguiente paso.** Esperar aprobación de la [fase 1B](roadmap.md) para sincronizar la selección de volumen y el enlace. No integrar en main sin permiso.
