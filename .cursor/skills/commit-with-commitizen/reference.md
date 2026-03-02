# Referencia: conventional commits (fallback)

Cuando no se puede usar el wizard de Commitizen (`npm run commit`), hacer un commit con mensaje convencional manual. El proyecto usa **cz-conventional-changelog**, que sigue Conventional Changelog.

## Tipos válidos

| Tipo       | Uso |
|-----------|-----|
| `feat`    | Nueva funcionalidad |
| `fix`     | Corrección de bug |
| `docs`    | Solo documentación |
| `style`   | Formato, espacios, etc. (no cambio de código) |
| `refactor`| Refactor sin cambiar comportamiento |
| `perf`    | Mejora de rendimiento |
| `test`    | Añadir o cambiar tests |
| `chore`   | Build, CI, deps, config (no código de app) |

## Formato del mensaje

```
type(scope): short description in imperative

Optional body.
Optional footer.
```

- **scope**: opcional; área del cambio (ej. `auth`, `ui`, `deps`).
- **short description**: imperativo, minúsculas, sin punto final (ej. "add button", "fix validation").
- Línea en blanco + body y footer solo si aportan contexto.

## Cómo inferir tipo y descripción del diff

1. Revisar `git diff --cached --name-only` y, si hace falta, `git diff --cached --stat` o un diff corto.
2. Elegir tipo:
   - Nuevos archivos de componente/docs/tests → `feat` o `docs` o `test` según contenido.
   - Cambios en dependencias, config, scripts → `chore`.
   - Cambios que arreglan un bug → `fix`.
   - Solo formato/estilo → `style`.
   - Reestructuración sin cambio de comportamiento → `refactor`.
3. Scope: opcional; derivar de la carpeta o módulo (ej. `ui`, `config`, `deps`).
4. Descripción: una frase imperativa que resuma el cambio (ej. "add Tailwind importer", "fix table layout", "update eslint config").

## Ejemplos de mensajes (fallback)

- `chore(deps): update react and storybook`
- `feat(ui): add Button component and stories`
- `fix(grid): correct cell alignment`
- `docs: update Architecture and devlog`
- `test(Button): add unit tests for variants`
