# Architecture — react-import-sheet-ui-tailwind

Documento de arquitectura del proyecto. Se actualiza cuando cambien features o estructura.

## Referencia de implementación (obligatoria)

**Toda la lógica, API y flujo de la importación vienen de la capa headless/raw.** Esta lib solo añade presentación con Tailwind.

| Recurso | URL | Uso |
|---------|-----|-----|
| **ai-context @cristianm/react-import-sheet-ui-raw** | [ai-context.md](https://github.com/cristianm-developer/react-import-sheet-ui-raw/blob/main/ai-context.md) | **Referencia principal para implementación:** hooks, wrappers, prop-getters, contrato DOM (`role`, `aria-*`, `data-*`), flujo de vistas (idle → mapping → process → result → error), telemetría, persistencia. Los componentes de esta lib consumen esa API y aplican clases Tailwind. |

Regla: al implementar o extender cualquier parte del importer (file picker, mapeo, progreso, tabla, paginación, etc.), consultar primero el ai-context de ui-raw para nombres de hooks, retornos (estado, acciones, getters) y ejemplos de uso.

---

## Documentos de sincronización (obligatorios)

| Documento       | Propósito                                                                 | Cuándo actualizar |
|-----------------|---------------------------------------------------------------------------|-------------------|
| Architecture.md | Visión, estructura, flujo, módulos, Construction Steps, estado actual    | Cambios de features o estructura |
| devlog.md       | Diario cronológico: qué se hizo, archivos tocados, bloqueos, próximos     | Cada hito o sesión |
| history.md      | Decisiones técnicas e implementación (ADRs)                              | Cada decisión relevante |
| ia-context.md   | Resumen compilado para la IA: API, contratos, flujo, superficie pública   | Cambios en hooks, tipos, pipeline, API |

Regla: `.agents/skills/ia-context-sync` (Golden Rule). Mantener los cuatro al día evita pérdida de contexto y permite que otra IA o equipo continúe con solo leer ia-context y Architecture.

---

## Visión

Esta librería es la **capa de presentación con Tailwind** sobre **@cristianm/react-import-sheet-ui-raw**. La raw es hooks-first y sin estilos; aquí se exponen **componentes ya estilizados** que consumen los hooks y wrappers de la raw, respetando el contrato DOM (a11y, `data-*`) y permitiendo customización vía `className` / `style` / `classes` por slot. El motor y el flujo (layout, engine, persist, stages, etc.) vienen del headless vía Raw; esta lib no redefine lógica de negocio.

---

## Retrocompatibilidad

Valoramos la **retrocompatibilidad**. Cada actualización debe mantener la compatibilidad con features y APIs anteriores; las implementaciones antiguas no deben ser alteradas por defecto. Si una feature nueva añade algo, el workflow anterior se mantiene y la nueva se expone bajo **parámetros, flags u opciones** que permitan integrarla de forma voluntaria (opt-in), sin perjudicar el comportamiento previo.

---

## Pilares / Categorías

| Capa | En ui-raw (referencia) | En esta lib (Tailwind) |
|------|-------------------------|-------------------------|
| Root / Workflow | useRawImporterRoot, useStatusView, RawImporterRoot, RawStatusGuard, RawImporterWorkflow | Componentes contenedor que usan RawImporterRoot + slots con UI Tailwind |
| File picker | useRawFilePicker, RawFilePicker | FilePicker / DropZone con estilos Tailwind |
| Mapping | useRawMappingTable, useRawMappingRow, useRawMappingSuggest, useRawImportAction | Tabla de mapeo y botón Importar estilizados |
| Process | useRawProgress, useRawStatus, useRawAbort, RawErrorBoundary | Barra de progreso, mensaje de estado, botón Cancelar |
| Data grid | useRawDataTable, useRawTableHead/Body/Row, useRawCell, useRawErrorBadge | Tabla de resultado, celdas editables, badges de error |
| View phase | RawViewPhaseProvider, useRawPagination, useRawFilterToggle, useRawExport, useRawPersistence | Toolbar, paginación, filtro, export, persistencia |

Cada componente de esta lib: llama al hook o wrapper correspondiente de la raw, aplica los getters a los nodos, y añade clases Tailwind (theme) y slots customizables.

---

## Flujo de negocio (resumen)

El flujo lo define la raw; esta lib solo lo presenta. Referencia: [ai-context ui-raw](https://github.com/cristianm-developer/react-import-sheet-ui-raw/blob/main/ai-context.md).

| Vista   | Hook principal (raw) | Contenido típico en esta lib |
|---------|----------------------|------------------------------|
| idle    | useRawFilePicker     | DropZone / FilePicker Tailwind |
| mapping | useRawMappingTable, useRawMappingRow, useRawImportAction | Tabla mapeo + botón Importar |
| process | useRawProgress, useRawStatus, useRawAbort | Barra progreso + Cancelar |
| result  | useRawDataTable, useRawTableHead/Body/Row/Cell, useRawPagination, useRawExport, useRawPersistence | Grid + toolbar + footer |
| error   | useRawStatus (errorDetail) | Mensaje error + reintentar (mismo que idle) |

---

## Estructura de archivos y Public API

*(Árbol bajo `src/`; qué exporta `index.ts`; qué no se exporta.)*

| Ruta | Contenido |
|------|------------|
| `src/index.ts` | Entry point de la librería |
| `src/styles.css` | Directivas Tailwind (base, components, utilities) |
| `src/components/ui/` | Button, Badge, Table, Progress (atómicos) |
| `src/components/importer/` | index, context/ThemeContext, steps (IdleStep, MappingStep, ProcessStep, ResultStep), parts (DataGrid, MappingRow, GridCell, Toolbar) |
| `src/components/TailwindImporter.tsx` | Orquestador (placeholder) |
| `src/hooks/` | Reexport useTheme y futuros hooks de conveniencia |
| `src/utils/` | cn (clsx + tailwind-merge) |

---

## Construction Steps

Alineados con los steps del ai-context de ui-raw. Cada step implementa los componentes Tailwind que consumen los hooks/wrappers de ese step.

| Step | Alcance (ui-raw) | En esta lib | Estado |
|------|------------------|-------------|--------|
| 2 | useRawImporterRoot, useStatusView, RawImporterRoot, RawStatusGuard | Root / Workflow con Tailwind | Pendiente |
| 3 | useRawFilePicker, useRawMappingTable/Row/Suggest, useRawImportAction | FilePicker, MappingTable, ImportButton | Pendiente |
| 4 | useRawProgress, useRawStatus, useRawAbort, RawErrorBoundary | Progress, Status, AbortButton, ErrorBoundary | Pendiente |
| 5 | useRawDataTable, useRawTableHead/Body/Row, useRawCell, useRawErrorBadge | DataTable, TableHead/Body/Row, Cell, ErrorBadge | Pendiente |
| 6 | RawViewPhaseProvider, useRawPagination, useRawFilterToggle, useRawExport, useRawPersistence | ViewPhase, Pagination, FilterToggle, Export, Persistence | Pendiente |
| 7 | RawImporterWorkflow | ImporterWorkflow (orquestador con slots Tailwind) | Pendiente |

---

## Estado actual

*(Qué está implementado por step, prioridad actual, documentación. Snapshot que se actualiza al cerrar cada tarea.)*

- **Step 01 (Project Setting):** Completado. Repo con package.json, ESLint, Prettier, Husky (pre-commit: lint-staged + Vitest), Commitizen, Vitest, Storybook (stories/ en root), tsup (CJS + ESM), estructura `/src` con placeholders (ui, importer/steps/parts, TailwindImporter, hooks, utils). Referencia ai-context documentada en README y Architecture. **Publicación npm:** metadata (repository, homepage, bugs, keywords, license, author), `publishConfig.access: "public"`, `prepublishOnly` (test + build), LICENSE MIT.
- Próximo: Step 02 (componentes según plan).

---

## Dependencias / Contrato externo

| Dependencia | Contrato |
|-------------|----------|
| **@cristianm/react-import-sheet-ui-raw** | API pública descrita en [ai-context.md](https://github.com/cristianm-developer/react-import-sheet-ui-raw/blob/main/ai-context.md): hooks, wrappers, prop-getters, contrato DOM. Esta lib no reimplementa lógica; consume esa API y aplica Tailwind. |
| **@cristianm/react-import-sheet-headless** | Transitiva vía ui-raw. ImporterProvider, layout, engine, pipeline. |
