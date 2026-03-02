# IA Context Sync

Skill para Cursor que mantiene sincronizada la documentación de contexto de un repositorio: **Architecture.md**, **devlog.md**, **history.md** e **ia-context.md**. Crea los archivos si no existen y aplica la *Golden Rule* de sincronización al inicio y al final de cada tarea.

## Qué hace

- **Al iniciar:** Comprueba que existan los cuatro archivos de contexto; crea los que falten con la estructura definida en la regla. Lee Architecture y las últimas entradas de history y devlog.
- **Durante la tarea:** Usa Architecture como referencia y mantiene en el checklist las actualizaciones de documentación necesarias.
- **Al cerrar la tarea:** Ejecuta la fase de documentación: actualiza Architecture (por anclas), history, devlog, ia-context y how-to si aplica.

No da por completada la tarea sin haber cumplido la fase de documentación.

## Cuándo usar

- El proyecto tiene (o debe tener) `Architecture.md`, `devlog.md`, `history.md`, `ia-context.md`.
- Quieres mantener actualizada la documentación de contexto.
- Al inicio de sesión para cargar contexto; al final de cada tarea para sincronizar docs.

## Instalación

Añade el skill desde el repositorio con:

```bash
npx skills add https://github.com/cristianm-developer/ia-context-sync.git --skill ia-context-sync
```

Esto instalará la regla en `.cursor/rules/ia-context-sync.mdc` y el skill quedará disponible para el agente cuando trabaje en un repo con documentación de contexto.

## Archivos del skill

| Archivo      | Descripción |
|-------------|-------------|
| `SKILL.md`  | Definición del skill y cuándo aplicarlo. |
| `rules.md`  | Regla completa: Golden Rule, estructura de Architecture.md, anclas, checklist inicio/durante/final. |
| `skill.json`| Manifest del skill (nombre, descripción, archivos a instalar). |

## Referencia

- Detalle de MUST, anclas y plantillas: ver [rules.md](rules.md) en este repositorio.
- La regla instalada se aplica globalmente (`**/*`) para recordar la sincronización en cada tarea.
