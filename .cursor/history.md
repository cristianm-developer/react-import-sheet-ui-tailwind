# History (ADRs)

Decisiones técnicas e implementación. Formato por entrada: título, fecha, estado, contexto, decisión, consecuencias.

---

## (Plantilla de entrada)

- **Título:** (nombre corto de la decisión)
- **Fecha:** YYYY-MM-DD
- **Estado:** Aceptada | Sustituida | Deprecada
- **Contexto:** (qué problema o necesidad)
- **Decisión:** (qué se decidió)
- **Consecuencias:** (impacto en código, API, dependencias)

---

### Documentación Construction Steps y Step 1 (configuración)

- **Título:** Documentación de pasos de construcción y Step 1 — Configuración del proyecto
- **Fecha:** 2025-03-02
- **Estado:** Aceptada
- **Contexto:** Necesidad de documentar cómo ejecutar y configurar el proyecto para npm, con tooling estándar.
- **Decisión:** Crear carpeta `.cursor/docs/construction-steps/` y documento `step-01-configuracion-proyecto.md` con checklist y comandos para: nombre @cristianm/react-import-sheet-ui-tailwind, React/React DOM, Tailwind (v4), ESLint, Prettier, Vitest, Storybook 10, Husky (pre-commit: lint, format check, test:run), Commitizen. Architecture.md actualizado con tabla Construction Steps y enlace al step 1.
- **Consecuencias:** El plan de construcción queda registrado en Architecture; la ejecución del proyecto se sigue desde construction-steps. Próximo hito: implementar el Step 1.

### Skill commit-with-commitizen (commit con Commitizen)

- **Título:** Skill para commit de todos los cambios con Commitizen
- **Fecha:** 2025-03-02
- **Estado:** Aceptada
- **Contexto:** Necesidad de que, cuando el usuario pida "commit", "comita eso", etc., se haga el commit de todos los cambios usando el flujo del proyecto (Commitizen / conventional commits).
- **Decisión:** Crear skill de proyecto en `.cursor/skills/commit-with-commitizen/`. Flujo: (1) `git add -A`, (2) si hay cambios, ejecutar `npm run commit`; si el entorno no es interactivo, fallback con `git commit -m "type(scope): description"` inferido del diff (reference.md con tipos y ejemplos).
- **Consecuencias:** Al pedir commit, la IA aplica la skill y deja los cambios commiteados con mensaje convencional; el usuario puede completar el wizard de cz en su terminal si se usa la opción interactiva.

### Skill component-story-with-docs (stories por componente)

- **Título:** Skill para crear story por componente con variantes y documentación
- **Fecha:** 2025-03-02
- **Estado:** Aceptada
- **Contexto:** Necesidad de que cada componente tenga su story de Storybook con todas las variantes, implementación real y documentación, en una ubicación estándar.
- **Decisión:** Crear skill de proyecto en `.cursor/skills/component-story-with-docs/`. Stories en carpeta `stories/` en la raíz; un folder por componente `stories/<ComponentName>/` con `<ComponentName>.stories.tsx` (CSF3) y opcional `<ComponentName>.mdx`. El story debe reflejar el uso final (mismas props y valores) y documentar variantes.
- **Consecuencias:** Al crear un componente, la IA aplica la skill y genera el story y la doc asociada; convención única para ubicación y formato de stories.

### Skill Vitest + subagente para tests en el flujo de features

- **Título:** Skill vitest-unit-tests y subagente vitest-feature-tests
- **Fecha:** 2025-03-02
- **Estado:** Aceptada
- **Contexto:** Necesidad de tests unitarios con Vitest que cubran funciones de componentes/hooks y variantes, y de separar la lógica de tests del flujo principal de implementación/edición/corrección.
- **Decisión:** Crear skill `.cursor/skills/vitest-unit-tests/` (SKILL.md + examples.md) que define estructura y patrones de tests con Vitest; crear subagente `.cursor/agents/vitest-feature-tests.md` que aplica esa skill de forma proactiva al implementar, editar o corregir features (workflow: identificar scope → aplicar skill → crear/actualizar tests → ejecutar suite → reportar).
- **Consecuencias:** Cobertura de tests alineada con features; el agente principal puede delegar tests al subagente para mantener responsabilidades separadas.

### Referencias canónicas: UI Raw y Headless como base de implementación

- **Título:** Regla implementation-reference-repos — UI Raw y Headless como referencia única
- **Fecha:** 2025-03-02
- **Estado:** Aceptada
- **Contexto:** Esta lib (Tailwind UI) debe alinearse con la API y el comportamiento de @cristianm/react-import-sheet-ui-raw (base de implementación) y con el motor y controladores de @cristianm/react-import-sheet-headless (validators, sanitizers, transformers).
- **Decisión:** Crear regla `.cursor/rules/implementation-reference-repos.mdc` que declara ambos repos como referencia canónica y enlaza: (1) UI Raw: ai-context.md y .cursor/Architecture.md; (2) Headless: ai-context.md, .cursor/docs/Architecture.md, docs/validators.md, docs/sanitizers.md, docs/transformers.md. La IA debe usar esos documentos para resolver API, hooks, contratos de datos y controladores; no confiar en suposiciones locales.
- **Consecuencias:** Implementaciones y extensiones de esta lib deben consultar los enlaces de la regla; evita desvíos respecto a la API pública y a los identificadores de validators/sanitizers/transformers del headless.

### Step 2 — Wrapper Tailwind y orquestador (documentación)

- **Título:** Documentación Step 2 — Wrapper sobre UI Raw, Tailwind, orquestador
- **Fecha:** 2025-03-02
- **Estado:** Aceptada
- **Contexto:** Necesidad de describir el funcionamiento e implementación de la capa Tailwind: esta lib como wrapper único sobre react-import-sheet-ui-raw, permitir clases propias y ofrecer orquestador propio o pre-diseñado.
- **Decisión:** Crear `.cursor/docs/construction-steps/step-02-wrapper-tailwind-orquestador.md` que define: (1) naturaleza solo wrapper (consumir Raw, no reimplementar lógica); (2) fuente de componentes según ai-context de la Raw; (3) Tailwind y fusión de className/style del usuario; (4) orquestador propio vs orquestador pre-diseñado; (5) estructura src/components, src/hooks, src/shared; (6) checklist de ejecución e integración en Architecture.
- **Consecuencias:** Architecture actualizado con Step 2 en Construction Steps y con rutas src/components, src/hooks, src/shared en Estructura de archivos. Implementación futura sigue el step 2.

### Step 1 ejecutado sin Storybook (usuario implementará Storybook)

- **Título:** Step 1 — Configuración ejecutada; Storybook fuera de alcance
- **Fecha:** 2025-03-02
- **Estado:** Aceptada
- **Contexto:** Ejecutar el Step 1 de construction-steps; Storybook generaba conflictos de dependencias y el usuario prefirió implementarlo él mismo.
- **Decisión:** Completar Step 1 con: npm, React, Tailwind v4, tsup, ESLint, Prettier, Vitest, Husky, Commitizen y README. No incluir Storybook ni scripts asociados; el usuario añadirá Storybook cuando lo implemente.
- **Consecuencias:** Proyecto listo para desarrollo y Step 2; scripts `dev`, `storybook`, `build-storybook` no están en package.json hasta que se añada Storybook.

### Step 2 — Estilos por parámetro (rounded, theme)

- **Título:** Estilos por parámetro en Step 2: rounded y theme (primary, secondary, tertiary, red, green, warning)
- **Fecha:** 2025-03-02
- **Estado:** Aceptada
- **Contexto:** El orquestador y los componentes debían aplicar estilos base (rounded, colores) de forma configurable; el usuario pidió que fuera por parámetro (no solo por clases) y que el workflow propagara a los hijos.
- **Decisión:** Añadir en step-02 la sección "Estilos por parámetro (theme / variantes)": (1) TailwindImporterWorkflow acepta `rounded` y `theme` (objeto con primary, secondary, tertiary, red, green, warning) y los propaga a todos los hijos; (2) cada componente puede consumir theme/rounded por contexto o prop opcional y fusionarlos con `className`; (3) todo opcional; colores semánticos red/green/warning para error/éxito/advertencia.
- **Consecuencias:** Checklist y "Cómo implementar" del Step 2 ampliados; implementación debe proveer contexto (o equivalente) y tipos de theme en src/shared; documentación de API en ia-context y README debe incluir rounded y theme.

### Tests colocalizados (no __tests__)

- **Título:** Tests junto al archivo que testean; no carpeta __tests__
- **Fecha:** 2025-03-02
- **Estado:** Aceptada
- **Contexto:** Unificar convención: los tests deben acompañar al archivo bajo test en la misma carpeta.
- **Decisión:** Regla `.cursor/rules/tests-alongside-files.mdc`: cada test es `*.test.ts` o `*.test.tsx` en la misma carpeta que el archivo que testea (ej. `Button.test.tsx` junto a `Button.tsx`). No usar carpeta `__tests__/`. Setup global de Vitest en un único archivo (ej. `src/test-setup.ts`). Skill vitest-unit-tests y Architecture actualizados para reflejar esta convención.
- **Consecuencias:** Tests existentes movidos/creados según la convención; la skill y el subagente vitest-feature-tests deben colocar siempre los tests colocalizados.

### Storybook 10.2.14 integrado

- **Título:** Integración de Storybook 10.2.14 en el proyecto
- **Fecha:** 2025-03-02
- **Estado:** Aceptada
- **Contexto:** El Step 1 había dejado Storybook para implementación posterior; el usuario integró Storybook 10.2.14 con éxito.
- **Decisión:** Dar por completada la integración de Storybook: versión 10.2.14, framework @storybook/react-vite, eslint-plugin-storybook, configuración en `.storybook/` (main.ts, preview.ts), scripts `storybook` y `build-storybook` en package.json. Documentar en Architecture, devlog, history e ia-context.
- **Consecuencias:** Step 1 queda cerrado con Storybook incluido; desarrollo visual y documentación de componentes vía Storybook; README y docs de contexto actualizados con scripts y estado.

### @cristianm/react-import-sheet-ui-raw integrado como dependencia

- **Título:** Integración de @cristianm/react-import-sheet-ui-raw en el proyecto
- **Fecha:** 2025-03-02
- **Estado:** Aceptada
- **Contexto:** Esta lib (react-import-sheet-ui-tailwind) es un wrapper de estilos Tailwind sobre la UI Raw; se requiere consumir componentes, hooks y API desde el paquete ui-raw como dependencia.
- **Decisión:** Añadir @cristianm/react-import-sheet-ui-raw como dependencia del proyecto (package.json). La implementación del Step 2 importa desde ese paquete y aplica Tailwind; la referencia canónica de API/contratos sigue en la regla implementation-reference-repos (ai-context y Architecture del repo Raw).
- **Consecuencias:** Documentación actualizada (Architecture, devlog, history, ia-context); la IA y los desarrolladores deben usar la Raw como base y no reimplementar lógica.

### Step 2 ejecutado — Wrapper Tailwind y orquestador implementados

- **Título:** Step 2 ejecutado — Wrapper Tailwind y orquestador
- **Fecha:** 2025-03-02
- **Estado:** Aceptada
- **Contexto:** Completar la implementación del wrapper Tailwind sobre react-import-sheet-ui-raw según step-02-wrapper-tailwind-orquestador.md.
- **Decisión:** Implementar según step-02: componentes envuelven Raw; theme vía ImporterThemeProvider; orquestador propio o pre-diseñado (TailwindImporterWorkflow); estructura src/components, src/hooks, src/shared; estilos por parámetro (rounded, theme).
- **Consecuencias:** Step 2 marcado como Completado; artefactos documentados en Architecture, devlog, ia-context, README; stories en stories/.

### Auto-convert para progresión de fases (convert() auto-trigger)

- **Título:** Auto-convert en TailwindImporterWorkflow + hook useAutoConvert para workflows custom
- **Fecha:** 2026-03-02
- **Estado:** Aceptada
- **Contexto:** El headless requiere una llamada explícita a `convert()` tras `processFile()` para entrar en mapping (`convertResult`) o continuar a process/result (`convertedSheet`). En el wrapper Tailwind, esto causaba que el workflow se “quedara” sin progresión si `convert()` no se disparaba, especialmente en composiciones custom con componentes/hook sueltos.
- **Decisión:** (1) Hacer que `TailwindImporterWorkflow` dispare `convert()` automáticamente con `useEffect` mientras no haya `convertResult` ni `convertedSheet` (usando `fuzzyMatch` desde `RootConfigContext`). (2) Exponer un hook público `useAutoConvert()` para que workflows custom (sin el orquestador pre-diseñado) puedan obtener el mismo comportamiento sin reimplementar la lógica.
- **Consecuencias:** Progresión de fases consistente en el orquestador pre-diseñado; mejora de DX para workflows custom. Cambio aditivo (no rompe API); documentación/README actualizados para recomendar `useAutoConvert()` (o `useConvert().convert()` manual) en composiciones propias.

### CSV fixtures + story de descarga (tooling de DX)

- **Título:** Fixtures de CSV por escenarios + Storybook page para descargarlos
- **Fecha:** 2026-03-02
- **Estado:** Aceptada
- **Contexto:** Necesidad de reproducir rápidamente escenarios comunes de importación (needs mapping, extra/missing columns, invalid data, many rows, empty data) para validar UI, mapping, validadores/sanitizers/transforms y comportamiento del workflow, sin depender de archivos externos.
- **Decisión:** Añadir `stories/_fixtures/samples.ts` con `CSV_SAMPLES` y `SampleId`, y crear el story `stories/CsvSamples/CsvSamples.stories.tsx` (título `Samples/CSV Samples`) para descargar y previsualizar los CSVs. Actualizar el story del workflow con botones de escenarios que cargan el sample correspondiente (y ajustar helpers `LoadSampleButton`/`PhaseGate`).
- **Consecuencias:** Mejor DX y QA manual en Storybook; escenarios repetibles y compartibles en el repo; documentación actualizada para descubrir los samples desde Storybook y reutilizarlos en stories futuras.

### FullImplementation story (espejo del Raw)

- **Título:** Story FullImplementation — implementación completa con RawErrorBoundary y controles
- **Fecha:** 2025-03-02
- **Estado:** Aceptada
- **Contexto:** Necesidad de una story que muestre el flujo completo de importación con Tailwind, espejando la implementación de referencia del Raw (FullImplementation), para validar integración, controles y manejo de errores.
- **Decisión:** Crear `stories/FullImplementation/FullImplementation.stories.tsx` con RawErrorBoundary, TailwindImporterRoot, TailwindImporterWorkflow, panel de progreso por fase, botones de descarga de CSV samples y controles completos (fuzzyMatch, editingEnabled, stages, autoApplyMappingWhenMismatchesAtMost, showErrorWhenMismatchesAbove, cellErrorPlacement, onSubmit). Corregir decorator de TailwindImporterWorkflow: usar `(Story) => <Story />` porque Storybook pasa args por contexto automáticamente.
- **Consecuencias:** Story de referencia para implementación completa; RawErrorBoundary captura errores de renderizado; documentación actualizada (Architecture, devlog, ia-context, README).
