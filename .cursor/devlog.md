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

### 2025-03-02

- **Qué:** Subpath exports y stories por componente. Para workflows propios: exportar componentes, hooks y shared por separado (`/components`, `/hooks`, `/shared`). Stories para cada componente: TailwindMappingTable, TailwindMappingRow, TailwindMappingSuggest, TailwindImportAction, TailwindProgressDisplay, TailwindStatusIndicator, TailwindAbortButton. Helpers LoadSampleButton y PhaseGate para stories que requieren fase mapping/process. useImporter reexportado en hooks.
- **Archivos:** `tsup.config.ts` (múltiples entries), `package.json` (exports), `stories/_helpers/`, `stories/TailwindMappingTable/`, `TailwindMappingRow/`, `TailwindMappingSuggest/`, `TailwindImportAction/`, `TailwindProgressDisplay/`, `TailwindStatusIndicator/`, `TailwindAbortButton/`, `.storybook/main.ts` (alias subpaths), README, ia-context.
- **Notas:** Usuario puede importar solo lo necesario: `import { TailwindFilePicker } from "@cristianm/react-import-sheet-ui-tailwind/components"`.

- **Qué:** Creación de Storybook stories para componentes Tailwind: TailwindImporterWorkflow (flujo completo, variantes rounded none/sm/md/lg/xl/full, theme custom primary), TailwindFilePicker (standalone dentro de Root, Default y WithCustomContent), TailwindImporterRoot (minimal wrapper con Default y WithTheme). Layout demo: name, email, age. Import desde `@cristianm/react-import-sheet-ui-tailwind`; alias viteFinal en `.storybook/main.ts` para resolver el paquete a src en desarrollo.
- **Archivos:** `stories/TailwindImporterWorkflow/TailwindImporterWorkflow.stories.tsx`, `stories/TailwindFilePicker/TailwindFilePicker.stories.tsx`, `stories/TailwindImporterRoot/TailwindImporterRoot.stories.tsx`, `.storybook/main.ts` (viteFinal + alias).
- **Notas:** build-storybook exitoso; ui-root preconstruido como dependencia.

- **Qué:** **Step 2 ejecutado.** Wrapper Tailwind sobre react-import-sheet-ui-raw: estructura `src/components`, `src/hooks`, `src/shared`; componentes Tailwind (Root, FilePicker, Mapping, Progress, Abort, Workflow); theme (rounded, colors); orquestador TailwindImporterWorkflow; stories para TailwindImporterWorkflow, TailwindFilePicker, TailwindImporterRoot; dependencia `@cristianm/react-import-sheet-ui-raw` (file:../react-import-sheet-ui-root).
- **Archivos:** `src/components/*`, `src/hooks/*`, `src/shared/*`, `src/index.ts`, `stories/*`, `package.json`.
- **Notas:** Step 2 completado según step-02; componentes envuelven Raw; theme vía ImporterThemeProvider; orquestador pre-diseñado TailwindImporterWorkflow.

### 2026-03-02

- **Qué:** Fix de progresión de fases: `TailwindImporterWorkflow` auto-dispara headless `convert()` tras `processFile()` para habilitar mapping (`convertResult`) o continuar a process/result (`convertedSheet`). Añadido hook público `useAutoConvert()` para workflows custom. Añadidos fixtures CSV y story utilitaria para descargarlos (`Samples/CSV Samples`), más botones de escenario en el story del workflow y helpers actualizados para samples por escenario. Demo layout de stories ampliado con sanitizers/validators/transformations.
- **Archivos:** `src/components/TailwindImporterWorkflow/TailwindImporterWorkflow.tsx`, `src/hooks/useAutoConvert.ts`, `src/hooks/index.ts`, `src/index.ts`, `stories/CsvSamples/CsvSamples.stories.tsx`, `stories/_fixtures/samples.ts`, `stories/_helpers/LoadSampleButton.tsx`, `stories/_helpers/PhaseGate.tsx`, `stories/_helpers/layout.ts`, `stories/TailwindImporterWorkflow/TailwindImporterWorkflow.stories.tsx`.
- **Notas:** Documentación sincronizada: `.cursor/Architecture.md`, `.cursor/devlog.md`, `.cursor/history.md`, `ia-context.md`, `README.md`, y Step 2 (`.cursor/docs/construction-steps/step-02-wrapper-tailwind-orquestador.md`).

- **Qué:** Fix TS2686 en Storybook/stories: eliminar referencias al namespace `React.*` en tipos de componentes y helpers de stories; asegurar que `stories/` esté dentro del proyecto TypeScript (usa `jsx: react-jsx`) para que VSCode no pida `import React` en cada story. Ajuste de `vite.config.ts` para tipado de `test` (Vitest) usando `defineConfig` desde `vitest/config`.
- **Archivos:** `tsconfig.json`, `vite.config.ts`, `stories/_helpers/PhaseGate.tsx`, `stories/_helpers/LoadSampleButton.tsx`, `stories/_helpers/layout.ts`, `stories/TailwindImporterRoot/TailwindImporterRoot.stories.tsx`, `stories/TailwindFilePicker/TailwindFilePicker.stories.tsx`, `src/components/*/types.ts`.
- **Notas:** Typecheck OK (`tsc -p tsconfig.json --noEmit`). Si el error persistía en el editor, reiniciar el TS Server para que re-cargue el `tsconfig.json`.

- **Qué:** Añadido `console.log` temporal en `TailwindFilePicker` para inspeccionar el objeto `state` del `RawFilePicker` durante debugging; no cambia la API pública ni el comportamiento funcional del componente.
- **Archivos:** `src/components/TailwindFilePicker/TailwindFilePicker.tsx`.
- **Notas:** Ayuda de depuración puntual; puede eliminarse cuando ya no sea necesaria la inspección detallada del estado.

### 2025-03-02

- **Qué:** Story FullImplementation creada: espejo del Raw FullImplementation con RawErrorBoundary, TailwindImporterRoot, TailwindImporterWorkflow, panel de progreso por fase, botones de descarga de CSV samples y controles completos (fuzzyMatch, editingEnabled, stages, autoApplyMappingWhenMismatchesAtMost, showErrorWhenMismatchesAbove, cellErrorPlacement, onSubmit). Fix decorator TailwindImporterWorkflow: `(Story) => <Story />` (Storybook pasa args por contexto). Eliminado debug `console.log` de TailwindFilePicker.
- **Archivos:** `stories/FullImplementation/FullImplementation.stories.tsx`, `stories/TailwindImporterWorkflow/TailwindImporterWorkflow.stories.tsx`, `src/components/TailwindFilePicker/TailwindFilePicker.tsx`.
- **Notas:** FullImplementation permite probar el flujo completo con controles interactivos en Storybook; RawErrorBoundary captura errores de renderizado.
