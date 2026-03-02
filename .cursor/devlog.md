# Devlog

Diario cronológico del proyecto. Entrada: `### YYYY-MM-DD`, qué se hizo, archivos tocados, bloqueos, próximos pasos.

---

### 2025-03-02

- **Qué:** Configuración inicial de documentación de contexto para Cursor. Creación de `.cursor/`, regla `ia-context-sync.mdc`, y plantillas de Architecture.md, devlog.md, history.md, ia-context.md.
- **Archivos:** `.cursor/rules/ia-context-sync.mdc`, `.cursor/Architecture.md`, `.cursor/devlog.md`, `.cursor/history.md`, `ia-context.md`, `.cursor/docs/sync-prompt.md`.
- **Notas:** Golden Rule activa; la IA debe sincronizar los cuatro documentos al inicio y al final de cada tarea.

- **Qué:** Subagente context-sync y regla para usarlo en toda orden. Toda tarea debe aplicar el flujo de sync (audit al inicio, documentación al cierre) por debajo.
- **Archivos:** `.cursor/agents/context-sync.md`, `.cursor/rules/use-context-sync-agent.mdc`.
- **Notas:** El subagente `context-sync` encapsula el protocolo; la regla `use-context-sync-agent.mdc` obliga a aplicarlo en cada orden.

### 2025-03-02

- **Qué:** Creación de documentación para ejecutar el proyecto: carpeta `construction-steps` y Step 1 (configuración del proyecto). Step 1 define nombre @cristianm/react-import-sheet-ui-tailwind, Tailwind (actualizado), ESLint, Prettier, Vitest, Storybook 10, Husky (pre-commit: lint, prettier, tests), Commitizen.
- **Archivos:** `.cursor/docs/construction-steps/step-01-configuracion-proyecto.md`, `.cursor/Architecture.md` (Construction Steps, Estructura de archivos, Estado actual).
- **Notas:** Siguiente paso lógico: ejecutar el checklist del Step 1 para tener el proyecto configurado.

- **Qué:** Añadido tsup al Step 1: build de la librería configurado para exportar CommonJS y ESM (dual package). Nueva sección 4 en step-01 con tsup.config.ts, package.json exports y checklist/orden actualizados.
- **Archivos:** `.cursor/docs/construction-steps/step-01-configuracion-proyecto.md`, `.cursor/Architecture.md` (Construction Steps, Dependencias).
- **Notas:** Build script: `tsup`; format: `['cjs', 'esm']`.

- **Qué:** Creación de la skill **component-story-with-docs**: genera el story de Storybook para cada componente creado, con variantes (props), implementación tal cual en uso final y documentación asociada; todo en carpeta `stories/` en la raíz.
- **Archivos:** `.cursor/skills/component-story-with-docs/SKILL.md`, `.cursor/skills/component-story-with-docs/reference.md`.
- **Notas:** Estructura `stories/<ComponentName>/<ComponentName>.stories.tsx` (CSF3), opcional `.mdx`; template y ejemplo en reference.md.

- **Qué:** Skill `vitest-unit-tests` y subagente `vitest-feature-tests`. La skill define cómo escribir tests unitarios con Vitest para funciones de componentes/hooks y sus variantes. El subagente separa la lógica de tests y se ejecuta durante implementación, edición o corrección de features.
- **Archivos:** `.cursor/skills/vitest-unit-tests/SKILL.md`, `.cursor/skills/vitest-unit-tests/examples.md`, `.cursor/agents/vitest-feature-tests.md`, `.cursor/Architecture.md` (Estructura de archivos, Estado actual).
- **Notas:** Usar el subagente de forma proactiva al implementar/editar/corregir features para mantener cobertura. Referencia: skill en `.cursor/skills/vitest-unit-tests/`.

- **Qué:** Regla de referencias de implementación: ui-raw y headless como base canónica. Creada `.cursor/rules/implementation-reference-repos.mdc` con URLs a ai-context y Architecture de react-import-sheet-ui-raw y react-import-sheet-headless, y a docs de validators, sanitizers y transformers del headless.
- **Archivos:** `.cursor/rules/implementation-reference-repos.mdc`, `.cursor/Architecture.md` (Dependencias / Contrato externo).
- **Notas:** La IA debe resolver API, hooks y controladores desde esos repos; no asumir contratos en local.

- **Qué:** Creación del documento Step 2 — Wrapper Tailwind y orquestador. Define que esta lib es solo un wrapper sobre react-import-sheet-ui-raw (ai-context), estructura src/components, src/hooks, src/shared, Tailwind + clases propias, orquestador propio o pre-diseñado. Integrado en Architecture (Construction Steps, Estructura de archivos, Estado actual).
- **Archivos:** `.cursor/docs/construction-steps/step-02-wrapper-tailwind-orquestador.md`, `.cursor/Architecture.md`, `.cursor/devlog.md`, `.cursor/history.md`, `ia-context.md`.
- **Notas:** Siguiente: ejecutar Step 1 y luego implementar Step 2 según el checklist.

- **Qué:** Ejecución del Step 1 (configuración del proyecto) sin Storybook — el usuario implementará Storybook. Inicializado: package.json (@cristianm/react-import-sheet-ui-tailwind), React/React DOM (peerDeps + tipos), Tailwind v4 + @tailwindcss/vite, tsup (CJS+ESM, dts), ESLint (flat config) + Prettier, Vitest + test de ejemplo, Husky (pre-commit: lint, format:check, test:run), Commitizen + cz-conventional-changelog, README con scripts.
- **Archivos:** `package.json`, `tsup.config.ts`, `vite.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `.prettierrc`, `.prettierignore`, `.husky/pre-commit`, `src/index.ts`, `src/index.css`, `src/__tests__/setup.ts`, `src/__tests__/example.test.tsx`, `README.md`, `.cursor/Architecture.md`, `ia-context.md`.
- **Notas:** Storybook descartado de este step; scripts `dev`, `storybook`, `build-storybook` eliminados hasta que el usuario añada Storybook.

### 2025-03-02

- **Qué:** Skill **commit-with-commitizen**: al pedir commit ("commit", "comita eso", etc.), el agente hace stage de todos los cambios (`git add -A`) y commit con Commitizen (`npm run commit`); fallback con mensaje convencional si no hay terminal interactiva.
- **Archivos:** `.cursor/skills/commit-with-commitizen/SKILL.md`, `.cursor/skills/commit-with-commitizen/reference.md`.
- **Notas:** Referencia con tipos conventional commits y cómo inferir mensaje en fallback. Architecture, devlog, history e ia-context actualizados.

- **Qué:** Integración en Step 2 de **estilos por parámetro**: workflow (TailwindImporterWorkflow) y componentes pueden recibir opcionalmente `rounded` y `theme` (colores: primary, secondary, tertiary, red, green, warning). El workflow propaga estos valores a todos los hijos; los componentes los consumen vía contexto o props y los fusionan con `className` del usuario.
- **Archivos:** `.cursor/docs/construction-steps/step-02-wrapper-tailwind-orquestador.md` (nueva sección "Estilos por parámetro (theme / variantes)", checklist y "Cómo implementar" actualizados), `.cursor/Architecture.md`, `.cursor/devlog.md`, `.cursor/history.md`, `ia-context.md`.
- **Notas:** Todo opcional; el usuario puede usar solo clases, solo parámetros o ambos. Colores semánticos red/green/warning para error/éxito/advertencia.

- **Qué:** Convención de tests colocalizados: los tests no van en `__tests__/` sino **junto al archivo** que testean (`*.test.ts`/`*.test.tsx` en la misma carpeta). Regla creada; Architecture y skill vitest actualizados; ejemplo movido de `src/__tests__/example.test.tsx` a `src/index.test.ts`, setup a `src/test-setup.ts`.
- **Archivos:** `.cursor/rules/tests-alongside-files.mdc`, `.cursor/Architecture.md`, `.cursor/skills/vitest-unit-tests/SKILL.md`, `vite.config.ts`, `src/index.test.ts`, `src/test-setup.ts`; eliminados `src/__tests__/example.test.tsx`, `src/__tests__/setup.ts`. `ia-context.md` actualizado.
- **Notas:** La skill y el subagente vitest deben colocar siempre los tests junto al módulo bajo test.

- **Qué:** **Storybook 10.2.14** integrado al proyecto con éxito. Scripts `storybook` y `build-storybook`; dependencias storybook, @storybook/react-vite, eslint-plugin-storybook; configuración en `.storybook/main.ts` y `.storybook/preview.ts`.
- **Archivos:** `package.json`, `.storybook/main.ts`, `.storybook/preview.ts`, y stories según convención del proyecto. Documentación actualizada: Architecture, devlog, history, ia-context, README.
- **Notas:** Desarrollo visual de componentes con `npm run storybook`; build estático con `npm run build-storybook`.

- **Qué:** **@cristianm/react-import-sheet-ui-raw** integrado como dependencia del proyecto. Esta lib (Tailwind) es wrapper sobre la Raw: componentes, hooks y API se consumen desde ese paquete. Referencia canónica en `.cursor/rules/implementation-reference-repos.mdc`.
- **Archivos:** `package.json` (dependencia añadida). Documentación actualizada: Architecture (Dependencias / Contrato externo, Estado actual), devlog, history, ia-context.
- **Notas:** Para implementar Step 2, importar desde `@cristianm/react-import-sheet-ui-raw` y aplicar estilos Tailwind; consultar ai-context y Architecture del repo Raw.
