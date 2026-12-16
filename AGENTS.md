# Los Hijos del Desorden — reglas para Codex

## Inicio y cierre de sesión
Antes de editar, comprueba directorio, remoto de lectura y escritura, rama, último commit y cambios con `pwd`, `git remote -v`, `git branch -avv`, `git log -1 --oneline` y `git status -sb --ignored`. Consulta [estado](docs/estado.md), README y la documentación del área. Conserva los cambios ajenos separados. Comprueba el remoto antes de publicar y no integres en main sin autorización.
Al terminar una tarea significativa, actualiza el estado, la referencia revisada y los documentos afectados. Distingue decisiones aprobadas de propuestas. Usa commits descriptivos en español con prefijo (docs, feat, fix, refactor o test).

## Proyecto
Web de la saga steampunk de Jorge. La versión original usa HTML, CSS y JavaScript, con datos en datos/, scripts en js/ y recursos en assets/. Antes de editar, revisar el código real y el estado de Git. No migrar el stack sin autorización.

## Identidad y canon
- Preservar la estética juvenil steampunk, cobre, vapor y maquinaria; mantener la identidad visual de Celesta y Nárveth.
- El emblema de las ciudades debe mantener arriba y correctamente orientada la ciudad seleccionada y sincronizar el contenido.
- Mantener la historia, nombres, personajes, ilustraciones y cuatro libros existentes. No inventar canon ni sustituir imágenes sin autorización.
- Preservar las páginas de detalle, tienda, carrito, animaciones, atlas, juegos y archivos existentes. No eliminar funcionalidades ajenas a la tarea.

## Desarrollo
- Diseñar cambios pequeños, responsive, accesibles con teclado, foco visible y movimiento reducido.
- Validar cantidades, eliminación, totales y persistencia del carrito. No simular pedidos o pagos reales; el frontend no es un backend de comercio.
- No publicar secretos, datos personales ni credenciales. No instalar dependencias, activar pagos ni desplegar sin necesidad y autorización.
- Usar ramas por mejora. No hacer force push ni sobrescribir cambios locales.

## Agentes
El agente principal coordina y revisa. Utilizar solo los perfiles pertinentes, con tareas delimitadas. Los perfiles de videojuegos son consultores adaptables a la web; los de motores se reservan para minijuegos cuando proceda. No asumir herramientas o hooks de Claude Code.
- Diseño: steampunk-designer, art-director, ux-designer.
- Canon: lore-specialist, narrative-director, world-builder.
- Web: frontend-developer, backend-developer, ecommerce-specialist, database-architect.
- Calidad: qa-tester, accessibility-specialist, security-engineer, performance-analyst.
- Planificación: project-coordinator, producer, technical-director.
- Minijuegos: game-designer, gameplay-programmer, systems-designer.
Delegar análisis independientes cuando el entorno lo permita; asignar archivos distintos al delegar escrituras y revisar diferencias. No hacer commits desde agentes delegados.

## Entrega
Ejecutar comprobaciones disponibles (sintaxis, pruebas, build si existe y flujos relevantes). Informar de archivos, cambios, resultados y riesgos; distinguir lo probado de lo no probado. No fusionar o desplegar sin autorización.
