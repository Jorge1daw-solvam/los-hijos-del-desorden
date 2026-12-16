# Estado de Los Hijos del Desorden

**Fase 2 terminada en `fix/carga-inicial` (código 093f009), pendiente de integración.** La base develop (f7ea8ff) incluye ambas correcciones del lector. Main sigue en b07c6f7.

La prioridad es que lectores de 12 a 18 años descubran y lean historias. Hay 15 páginas HTML con estilos en css/, datos en datos/, lógica en js/ y recursos en assets/. El [mapa](arquitectura.md) explica el recorrido desde el emblema a ciudades, personajes, atlas, cuatro libros y muestras. También hay juegos, tienda de prueba y perfil local.

- **Hecho.** Se optimizaron inicio, saga y galería sin alterar los recursos originales. La carga inicial bajó entre un 51,7 % y un 89,9 % en las seis mediciones locales. Las pruebas del lector siguen pasando. Véase la [comparativa](auditoria.md#fase-2--carga-inicial).
- **Aprobado.** Conservar tecnología, canon e identidad. Alcance y límites en [decisiones](decisiones.md).
- **Abierto.** Ocho páginas sin h1 y 8,02 MB de recursos iniciales en galería de escritorio. No se identificó un catálogo específico de cuentos. Véanse [pruebas y límites](auditoria.md).
- **Siguiente paso.** Revisar la fase 2 antes de integrarla en develop. La [fase 3](roadmap.md) de accesibilidad y experiencia de lectura queda pendiente de aprobación.
