# Codex Game Agents

49 subagentes para desarrollo de videojuegos, incluidos perfiles de diseño,
producción, QA, Godot, Unity y Unreal.

Para usarlos en otro proyecto, copia los perfiles de `.codex/agents/` a la
misma ruta en la raíz de ese proyecto y abre una sesión nueva de Codex.
Para usarlos en todos tus proyectos locales, puedes copiarlos a
`~/.codex/agents/` o a `$CODEX_HOME/agents/` si usas una ruta personalizada.

Por ejemplo, pide a Codex que use `game-designer` para revisar el bucle
principal del juego y `godot-gdscript-specialist` para planificar su implementación.

Perfiles adaptados de [Claude Code Game Studios](https://github.com/donchitos/claude-code-game-studios)
(revisión `abc0de79d6ceb0b5d7aa693945849b3937afbe6a`, licencia MIT).
El paquete incluye perfiles TOML. Los comandos, las skills y los hooks de
Claude Code pertenecen al repositorio de origen.
