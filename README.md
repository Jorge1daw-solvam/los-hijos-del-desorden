# Los Hijos del Desorden

Repositorio de desarrollo de la web de la saga steampunk. Web estática para descubrir los cuatro libros, leer fragmentos y explorar Celesta y Nárveth.

## Desarrollo local
Desde la raíz, ejecuta `python3 -m http.server 8000 --bind 127.0.0.1` y abre http://127.0.0.1:8000/. No requiere instalación ni compilación. Usa siempre el mismo origen para conservar el progreso local. La tienda es de prueba.

## Guía del repositorio
Empieza por el [estado](docs/estado.md). Consulta la [arquitectura](docs/arquitectura.md), la [auditoría](docs/auditoria.md), las [decisiones](docs/decisiones.md), el [plan propuesto](docs/roadmap.md) y el [historial](CHANGELOG.md).

## Codex
- AGENTS.md: reglas del proyecto.
- .codex/agents/: 58 perfiles (9 propios y 49 de Stivank).
- docs/: arquitectura, roadmap y coordinación.
- scripts/instalar-agentes.sh: restaura perfiles externos ausentes desde la revisión fijada sin sobrescribir los existentes.
- third-party/codex-game-agents/: licencia MIT y atribución originales.

Abrir una sesión nueva de Codex desde la raíz. No publicar secretos ni activar pagos reales desde el frontend.
