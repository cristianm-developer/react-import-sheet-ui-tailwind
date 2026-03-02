# Architecture — react-import-sheet-ui-tailwind

UI para importación de hojas (sheet/Excel/CSV) con Tailwind. Se actualiza cuando cambien features o estructura.

## Documentos de sincronización (obligatorios)

| Documento | Ubicación | Propósito | Cuándo actualizar |
|-----------|-----------|-----------|-------------------|
| Architecture | `.cursor/Architecture.md` | Visión, estructura, flujo, Construction Steps, estado | Cambios de features o estructura |
| devlog | `.cursor/devlog.md` | Diario cronológico: qué se hizo, archivos, bloqueos | Al cerrar cada tarea / hito |
| history | `.cursor/history.md` | ADRs y decisiones técnicas | Cuando haya decisión técnica relevante |
| ia-context | `ia-context.md` (raíz) | Resumen para IA: API, contratos, hooks, pipeline | Cambios en API, hooks, tipos, pipeline |
| README | `README.md` (raíz) | Entrada pública: features, uso, Storybook, guías | Cambios visibles o de superficie pública |

Regla que define la Golden Rule: `.cursor/rules/ia-context-sync.mdc`. Mantener los cinco al día evita pérdida de contexto y permite que otra IA o equipo continúe con solo leer ia-context y Architecture (README como entrada pública).

---

## Visión

(Enfoque de alto nivel: ej. componentes UI con Tailwind que consumen un headless/core de importación de sheets.)

---

## Pilares / Categorías

(Hooks por fase, wrappers, orquestador — rellenar según el proyecto.)

---

## Flujo de negocio (resumen)

| Paso | Componente / Hook | API / Core |
|------|-------------------|------------|
| (por definir) | | |

---

## Estructura de archivos y Public API

| Ruta | Contenido |
|------|-----------|
| `src/` | Punto de entrada `index.ts`, `index.css` (Tailwind), `test-setup.ts` (setup Vitest). **Tests:** cada archivo tiene su test junto a él (`*.test.ts` / `*.test.tsx` en la misma carpeta), no en `__tests__/`. Regla: `.cursor/rules/tests-alongside-files.mdc`. |
| `src/components` | Componentes UI wrapper sobre react-import-sheet-ui-raw, estilizados con Tailwind; orquestador pre-diseñado (Step 2) |
| `src/hooks` | Hooks de conveniencia: reexport o composición sobre hooks de la Raw (Step 2) |
| `src/shared` | Utilidades compartidas: cn, constantes, tipos reexportados (Step 2) |
| `.cursor/docs/construction-steps/` | Documentación de pasos de construcción (step-01, step-02-wrapper-tailwind-orquestador.md) |
| `.cursor/skills/vitest-unit-tests/` | Skill para crear y mantener tests unitarios con Vitest (componentes, hooks, variantes) |
| `.cursor/agents/` | Subagentes: context-sync (documentación), vitest-feature-tests (tests en implementación/edición/corrección) |
| `.cursor/skills/component-story-with-docs/` | Skill para crear el story de cada componente: variantes, implementación final, documentación; stories en `stories/` (raíz) |
| `.cursor/skills/commit-with-commitizen/` | Skill para commit de todos los cambios con Commitizen; se aplica cuando el usuario pide "commit", "comita eso", etc. |
| `.storybook/` | Configuración de Storybook 10 (main.ts, preview.ts); integrado con React + Vite. |
| `stories/<ComponentName>/` | Story y documentación por componente (Storybook 10.2.14): `<ComponentName>.stories.tsx`, opcional `<ComponentName>.mdx` |
| `stories/CsvSamples/` | Story utilitaria: descarga de CSVs de ejemplo para probar escenarios del workflow (mapping, extras, missing columns, invalid data, many rows, empty data). |
| `stories/FullImplementation/` | Story de implementación completa: espejo del Raw FullImplementation con RawErrorBoundary, TailwindImporterRoot, TailwindImporterWorkflow, panel de progreso por fase, botones de descarga de CSV samples y controles completos (fuzzyMatch, editingEnabled, stages, autoApplyMappingWhenMismatchesAtMost, showErrorWhenMismatchesAbove, cellErrorPlacement, onSubmit). |
| `stories/_fixtures/samples.ts` | Fixtures de CSV por escenario (`CSV_SAMPLES`, `SampleId`) usadas por stories y helpers. |
| `stories/_helpers/layout.ts` | Layout demo para stories con sanitizers/validators/transformations (headless) para ejercitar casos reales. |
| `.cursor/rules/tests-alongside-files.mdc` | Regla: tests colocalizados (`*.test.ts`/`*.test.tsx` junto al archivo bajo test); no usar `__tests__/`. |
| (resto por definir) | |

---

## Construction Steps

| Step | Archivo | Descripción | Estado |
|------|---------|-------------|--------|
| 1 | [step-01-configuracion-proyecto.md](.cursor/docs/construction-steps/step-01-configuracion-proyecto.md) | Configuración del proyecto: nombre @cristianm/react-import-sheet-ui-tailwind, tsup (CJS+ESM), Tailwind, ESLint, Prettier, Vitest, Husky, Commitizen, **Storybook 10.2.14** | Completado |
| 2 | [step-02-wrapper-tailwind-orquestador.md](.cursor/docs/construction-steps/step-02-wrapper-tailwind-orquestador.md) | Wrapper Tailwind sobre react-import-sheet-ui-raw: src/components, src/hooks, src/shared; estilos por parámetro (rounded, theme: primary/secondary/tertiary, red/green/warning); orquestador propio o pre-diseñado | Completado |

---

## Estado actual

- Documentación de contexto creada; regla ia-context-sync activa en Cursor.
- Carpeta **construction-steps** creada en `.cursor/docs/construction-steps/` con Step 1 (configuración del proyecto) documentado.
- **Skill** `vitest-unit-tests` (`.cursor/skills/vitest-unit-tests/`): guía para tests con Vitest de funciones de componentes/hooks y sus variantes.
- **Subagente** `vitest-feature-tests` (`.cursor/agents/vitest-feature-tests.md`): aplica la lógica de tests de forma separada durante implementación, edición o corrección de features.
- Skill **component-story-with-docs** creada: al crear un componente, generar story en `stories/<ComponentName>/` con variantes, props y documentación (CSF3 + opcional MDX).
- Skill **commit-with-commitizen** creada: cuando el usuario pide hacer commit ("commit", "comita eso", etc.), hacer `git add -A` y commit con `npm run commit` (Commitizen); fallback con mensaje convencional si el entorno no es interactivo (ver `.cursor/skills/commit-with-commitizen/`).
- **Step 2** documentado: [step-02-wrapper-tailwind-orquestador.md](.cursor/docs/construction-steps/step-02-wrapper-tailwind-orquestador.md) — wrapper solo sobre react-import-sheet-ui-raw, estructura src/components, src/hooks, src/shared, orquestador propio o pre-diseñado; **estilos por parámetro**: workflow y componentes aceptan opcionalmente `rounded` y `theme` (primary, secondary, tertiary, red, green, warning) vía props o contexto; los hijos del workflow heredan y aplican esos valores; el usuario puede seguir pasando `className` para overrides.
- **Step 1 ejecutado:** proyecto npm inicializado (@cristianm/react-import-sheet-ui-tailwind), React/React DOM (peerDeps), Tailwind v4 + Vite (plugin), tsup (CJS+ESM), ESLint + Prettier, Vitest + test de ejemplo, Husky (pre-commit: lint, format:check, test:run), Commitizen, README. **Storybook 10.2.14** integrado con éxito (storybook, build-storybook; @storybook/react-vite, eslint-plugin-storybook).
- **@cristianm/react-import-sheet-ui-raw** integrado como dependencia del proyecto: esta lib es wrapper sobre la Raw; API, componentes y hooks se consumen desde ese paquete (referencia canónica en `.cursor/rules/implementation-reference-repos.mdc`).
- **Tests:** ubicación colocalizada: cada archivo se testea con un `*.test.ts`/`*.test.tsx` en la misma carpeta (regla `tests-alongside-files.mdc`); no se usa `__tests__/`.
- **Step 2 ejecutado:** Wrapper Tailwind y orquestador implementados. **Artefactos:** `src/components` (TailwindImporterRoot, TailwindFilePicker, TailwindMappingTable, TailwindMappingRow, TailwindMappingSuggest, TailwindImportAction, TailwindProgressDisplay, TailwindStatusIndicator, TailwindAbortButton, TailwindImporterWorkflow), `src/hooks` (reexports de Raw + useImporter + **useAutoConvert**), `src/shared` (cn, theme types, ImporterThemeProvider, constantes rounded/theme). **Subpath exports:** `/components`, `/hooks`, `/shared` para workflows propios.
- **Auto-convert:** TailwindImporterWorkflow auto-dispara `convert()` para progresión de fases (mapping/process/result); para workflows custom, hook público `useAutoConvert()`.
- **Stories (DX):** botones por escenario en `TailwindImporterWorkflow` story (`needs-mapping`, `extra-columns`, `missing-columns`, `invalid-data`, `valid-data`, `many-rows`, `empty-data`) y story `Samples/CSV Samples` para descargar fixtures. Helpers `LoadSampleButton`/`PhaseGate` usan samples por escenario.
- **FullImplementation story:** `stories/FullImplementation/FullImplementation.stories.tsx` — implementación completa que espeja el Raw FullImplementation: RawErrorBoundary, TailwindImporterRoot, TailwindImporterWorkflow, panel de progreso por fase, botones de descarga de CSV samples y controles completos (fuzzyMatch, editingEnabled, stages, autoApplyMappingWhenMismatchesAtMost, showErrorWhenMismatchesAbove, cellErrorPlacement, onSubmit). Decorator de TailwindImporterWorkflow corregido: `(Story) => <Story />` (Storybook pasa args por contexto). Debug `console.log` eliminado de TailwindFilePicker.

---

## Dependencias / Contrato externo

- **Build de la librería:** tsup, configurado para exportar CommonJS y ESM (dual package). Campos `main`, `module`, `types` y `exports` en package.json.
- **@cristianm/react-import-sheet-ui-raw:** dependencia del proyecto (package.json). Esta lib es un wrapper sobre la Raw: componentes, hooks y API se importan desde ese paquete; no se reimplementa lógica. Referencia canónica: ai-context y Architecture del repo ui-raw (regla `.cursor/rules/implementation-reference-repos.mdc`).
- **Referencias de implementación (canónicas):** Regla `.cursor/rules/implementation-reference-repos.mdc`. Esta lib se basa en:
  - **@cristianm/react-import-sheet-ui-raw** — base de implementación (ya integrada como dependencia): consumo, API, hooks, arquitectura (ai-context y Architecture del repo).
  - **@cristianm/react-import-sheet-headless** — motor: validadores, sanitizers, transformers, pipeline (ai-context, Architecture, docs/validators.md, docs/sanitizers.md, docs/transformers.md).
  La IA debe usar esos documentos como referencia única para API, contratos de datos y controladores al implementar esta capa Tailwind.
