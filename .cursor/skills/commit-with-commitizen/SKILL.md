---
name: commit-with-commitizen
description: Commits all current changes using the project's Commitizen (conventional commits). Use when the user asks to commit, "commit it", "comita eso", "haz commit", "commitear", or similar.
---

# Commit con Commitizen

Cuando el usuario pida hacer commit de los cambios, ejecutar este flujo para dejar todos los cambios commiteados usando el estándar del proyecto (Commitizen / conventional commits).

## Cuándo aplicar

- Usuario dice: "commit", "commit it", "comita", "comita eso", "haz commit", "commitear", "hacer commit", "guardar cambios en git", etc.
- Objetivo: commit de **todos** los cambios pendientes usando Commitizen.

## Flujo obligatorio

1. **Añadir todos los cambios al stage**
   - Ejecutar: `git add -A` (o `git add .` en la raíz del repo).
   - Comprobar que hay algo en stage: `git status --short`.

2. **Si no hay nada que commitear**
   - Si `git status` no muestra archivos staged: informar al usuario que no hay cambios para commitear y terminar.

3. **Hacer el commit (siempre sin interacción)**
   - Generar un mensaje de commit convencional a partir de los cambios (ver [reference.md](reference.md)).
   - Ejecutar: `git commit -m "type(scope): short description"`.
   - El agente **no** usa `npm run commit` (Commitizen interactivo); siempre crea el mensaje e invoca `git commit -m` para que el commit se complete sin prompts.

## Resumen de comandos

| Paso | Comando |
|------|--------|
| Stage todo | `git add -A` |
| Commit (interactivo) | `npm run commit` |
| Commit (fallback) | `git commit -m "type(scope): description"` |

## Notas

- El proyecto usa `cz-conventional-changelog` (config en `package.json` → `config.commitizen`).
- No hacer `git commit -m "..."` salvo en el fallback; en condiciones normales usar siempre `npm run commit` para respetar el flujo Commitizen.
- Si tras `git add -A` el usuario prefiere commitear solo parte de los archivos, puede deshacer el stage y el agente puede guiarle; por defecto el skill commitea **todos** los cambios.
