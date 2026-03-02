# IA Context — react-import-sheet-ui-tailwind

Resumen compilado para que la IA pueda **implementar** o **usar** este repositorio. Solo lo imprescindible: API, contratos, estado, acciones por hook.

**Actualizar** cuando cambie: hooks públicos, tipos públicos, pipeline en core, o cualquier superficie expuesta.

---

## Cómo ejecutar / configurar el proyecto

- **Documentación de pasos:** `.cursor/docs/construction-steps/`. Step 1: [step-01-configuracion-proyecto.md](.cursor/docs/construction-steps/step-01-configuracion-proyecto.md) — configuración del proyecto. Step 2: [step-02-wrapper-tailwind-orquestador.md](.cursor/docs/construction-steps/step-02-wrapper-tailwind-orquestador.md) — wrapper Tailwind sobre react-import-sheet-ui-raw (src/components, src/hooks, src/shared), clases propias, **estilos por parámetro** (rounded, theme: primary/secondary/tertiary, red/green/warning), orquestador propio o pre-diseñado. Seguir el checklist de cada step.
- **Estado:** Step 1 y Step 2 ejecutados. **@cristianm/react-import-sheet-ui-raw** integrado como dependencia (esta lib es wrapper sobre la Raw). Scripts: build, lint, lint:fix, format, format:check, test, test:run, commit, prepare (husky), storybook, build-storybook.
- **Dependencia base:** Para API, componentes y hooks de la capa UI, importar desde `@cristianm/react-import-sheet-ui-raw`; consultar ai-context y Architecture de ese repo (regla `.cursor/rules/implementation-reference-repos.mdc`).
- **Tests unitarios:** Skill `vitest-unit-tests` (`.cursor/skills/vitest-unit-tests/`); subagente `vitest-feature-tests` (`.cursor/agents/vitest-feature-tests.md`). **Ubicación:** cada test va **junto al archivo** que testea (`*.test.ts`/`*.test.tsx` en la misma carpeta); no usar `__tests__/`. Regla: `.cursor/rules/tests-alongside-files.mdc`.
- **Commit:** Skill `commit-with-commitizen` (`.cursor/skills/commit-with-commitizen/`). Cuando el usuario pida hacer commit ("commit", "comita eso", etc.), aplicar la skill: `git add -A` y luego `npm run commit` (Commitizen); si no hay terminal interactiva, usar fallback con mensaje convencional (ver reference.md del skill).

---

## Stories (Storybook 10.2.14)

- **Versión:** Storybook 10.2.14; framework @storybook/react-vite. Configuración en `.storybook/main.ts` y `.storybook/preview.ts`.
- **Scripts:** `npm run storybook` (desarrollo), `npm run build-storybook` (build estático).
- **Ubicación:** carpeta `stories/` en la **raíz** del repo (no en `src/`).
- **Por componente:** `stories/<ComponentName>/<ComponentName>.stories.tsx` (CSF3), opcional `stories/<ComponentName>/<ComponentName>.mdx`.
- **Skill:** `.cursor/skills/component-story-with-docs/` — al crear un componente, generar story con variantes (props), implementación final y documentación; ver SKILL.md y reference.md para template.
- **Stories existentes:** Cada componente tiene su story. TailwindImporterWorkflow, TailwindFilePicker, TailwindImporterRoot, TailwindMappingTable, TailwindMappingRow, TailwindMappingSuggest, TailwindImportAction, TailwindProgressDisplay, TailwindStatusIndicator, TailwindAbortButton. Los que requieren fase (mapping, process) usan LoadSampleButton o PhaseGate.
- **FullImplementation story:** `stories/FullImplementation/FullImplementation.stories.tsx` — implementación completa que espeja el Raw FullImplementation: RawErrorBoundary (de `@cristianm/react-import-sheet-ui-raw`), TailwindImporterRoot, TailwindImporterWorkflow, panel de progreso por fase, botones de descarga de CSV samples y controles completos (fuzzyMatch, editingEnabled, stages, autoApplyMappingWhenMismatchesAtMost, showErrorWhenMismatchesAbove, cellErrorPlacement, onSubmit). **Nota RawErrorBoundary:** captura errores de renderizado; envolver el workflow en RawErrorBoundary para evitar que errores no controlados rompan la UI.
- **CSV samples (DX):** `Samples/CSV Samples` (`stories/CsvSamples/CsvSamples.stories.tsx`) permite **descargar** fixtures CSV definidos en `stories/_fixtures/samples.ts` (`CSV_SAMPLES`, `SampleId`). El story del workflow incluye botones de escenarios que cargan estos samples.
- **Demo layout para stories:** `stories/_helpers/layout.ts` incluye sanitizers/validators/transformations para ejercitar el pipeline del headless en Storybook.

---

## API surface

**Exports públicos** (desde `src/index.ts` o subpaths):

- **Entry principal:** `@cristianm/react-import-sheet-ui-tailwind` — todo.
- **Subpath exports (para workflows propios):**
  - `@cristianm/react-import-sheet-ui-tailwind/components` — solo componentes.
  - `@cristianm/react-import-sheet-ui-tailwind/hooks` — solo hooks (useStatusView, useRawFilePicker, useImporter, etc.).
  - `@cristianm/react-import-sheet-ui-tailwind/shared` — cn, theme, ImporterThemeProvider.
- **Componentes:** TailwindImporterRoot, TailwindFilePicker, TailwindMappingTable, TailwindMappingRow, TailwindMappingSuggest, TailwindImportAction, TailwindProgressDisplay, TailwindStatusIndicator, TailwindAbortButton, TailwindImporterWorkflow.
- **Hooks (reexportados):** useStatusView, useRawFilePicker, useRawMappingTable, useRawMappingRow, useRawMappingSuggest, useRawImportAction, useRawProgress, useRawStatus, useRawAbort, useImporter.
- **Shared:** cn, useImporterTheme, ImporterThemeProvider; tipos RoundedValue, ThemeColors, ImporterTheme; constantes DEFAULT_ROUNDED, ROUNDED_CLASSES, DEFAULT_THEME_COLORS.
- **Theme:** rounded (`RoundedValue`), colores (`ThemeColors`: primary, secondary, tertiary, red, green, warning); propagación vía ImporterThemeProvider.
- **Stories:** en `stories/` — cada componente tiene su story (TailwindImporterWorkflow, TailwindFilePicker, TailwindImporterRoot, TailwindMappingTable, TailwindMappingRow, TailwindMappingSuggest, TailwindImportAction, TailwindProgressDisplay, TailwindStatusIndicator, TailwindAbortButton).
- **Auto-convert:** `useAutoConvert()` (en `/hooks` y entry principal) para workflows propios: llama `convert()` automáticamente tras `processFile()` para que exista mapping stage (`convertResult`) o continúe a process/result (`convertedSheet`). **Nota:** `TailwindImporterWorkflow` ya hace auto-convert internamente; el hook es para composiciones custom.
- **CSV samples story:** `Samples/CSV Samples` para descargar fixtures (`CSV_SAMPLES`) y probar escenarios del workflow desde Storybook.
- **Nota TailwindFilePicker:** Componente fino como wrapper sobre `RawFilePicker` de la UI Raw; es un buen punto para inspeccionar el `state` del RawFilePicker al depurar problemas de integración.
- **Nota RawErrorBoundary:** Para capturar errores de renderizado en el flujo de importación, envolver el workflow en `RawErrorBoundary` (de `@cristianm/react-import-sheet-ui-raw`). Ver FullImplementation story como referencia.

---

## Contratos de datos

(Tipos/interfaces públicos consumidos por la librería.)

---

## Hooks (si aplica)

Por hook: nombre, retorno, parámetros, contrato DOM, ejemplo mínimo.

---

## Pipeline / flujo

(Orden de transformaciones en el core: ej. Parser → Convert → Sanitizer → Validator → Transform.)

---

## Advertencias y superficie de tipos

(Seguridad, límites conocidos, qué no se exporta.)
