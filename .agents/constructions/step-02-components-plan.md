# Step 02 — Plan de componentes (Tailwind Importer)

**Objetivo:** Definir el plano de todos los componentes necesarios para implementar el port visual de `@cristianm/react-import-sheet-ui-raw` con Tailwind. Solo documento de diseño; la implementación se hará en pasos posteriores.

**Referencia obligatoria:** [ai-context.md — react-import-sheet-ui-raw](https://github.com/cristianm-developer/react-import-sheet-ui-raw/blob/main/ai-context.md)

---

## 0. Confirmación vs ai-context (Raw)

El Step 02 implementa los features expuestos en [ai-context.md](https://github.com/cristianm-developer/react-import-sheet-ui-raw/blob/main/ai-context.md) de la siguiente forma:

| API Raw (hook / wrapper) | Uso en Step 02 |
|--------------------------|----------------|
| **useRawImporterRoot** / **RawImporterRoot** | `TailwindImporter` configura y usa `RawImporterRoot` (layout, engine, persist, stages, autoApplyMappingWhenMismatchesAtMost, showErrorWhenMismatchesAbove). |
| **useStatusView** / **RawStatusGuard** | `TailwindImporter` usa `RawImporterWorkflow`, que internamente usa `useStatusView` para elegir la vista (idle / mapping / process / result / error). |
| **RawImporterWorkflow** | Orquestador Raw; los slots se rellenan con los steps Tailwind (IdleStep, MappingStep, etc.) por defecto. |
| **useRawFilePicker** / RawFilePicker | `IdleStep` → part **FilePicker** (getRootProps, getInputProps, isDragging). |
| **useRawMappingTable**, **useRawMappingRow**, **useRawMappingSuggest**, **useRawImportAction** | `MappingStep` → **MappingTable**, **MappingRow**, **ImportActionButton**. |
| **useRawProgress**, **useRawStatus**, **useRawAbort** | `ProcessStep` → **ProgressDisplay**, **AbortButton**. |
| **RawViewPhaseProvider** | Obligatorio en vista RESULT: `ResultStep` envuelve toolbar + grid + footer en `RawViewPhaseProvider` (según ai-context). |
| **useRawDataTable** / **RawDataTableProvider** | `ResultStep` → **DataGrid** con contexto de tabla (Roaming Tabindex, editingEnabled). |
| **useRawTableHead**, **useRawTableBody**, **useRawTableRow** | `ResultStep` → **DataGrid** (cabeceras y filas). |
| **useRawCell** | `ResultStep` → part **GridCell** (value, getCellProps, getEditInputProps, getErrorProps, estados Default/Error/Pending/Editing). |
| **useRawErrorBadge** | `ResultStep` → part **ErrorBadge**. |
| **useRawPagination**, **useRawFilterToggle**, **useRawExport**, **useRawPersistence** | `ResultStep` → **Pagination**, **ResultToolbar**, **PersistenceBanner**. |
| **useRawStatus** (errorDetail) | `ErrorStep` (mensaje + reintentar). |

**Opcional no cubierto en el plan:** **RawErrorBoundary** (Error Boundary para fallos fatales tipo Worker/React). Se puede añadir en Step 03 envolviendo el árbol del importer si se desea.

---

## 1. Contexto

- Este proyecto es un **port visual** sobre la lib Raw: misma API de hooks y flujo (idle → mapping → process → result → error), pero con **componentes estilizados con Tailwind**.
- El usuario final puede:
  - Usar el **orquestador llave en mano** (`TailwindImporter`) con estilos por defecto.
  - Sustituir **slots** (renderIdle, renderMapping, etc.) por sus propios componentes.
  - Usar **parts** atómicos (`GridCell`, `MappingRow`, etc.) para montar una UI totalmente custom con los estilos base de la librería.

---

## 2. Mapeo vistas Raw → componentes Tailwind

| Vista Raw (`useStatusView().view`) | Slot RawImporterWorkflow   | Componente Step (Tailwind) | Hooks Raw que consumirá |
|-----------------------------------|----------------------------|----------------------------|-------------------------|
| `idle`                            | `renderIdle`               | `IdleStep`                 | `useRawFilePicker`      |
| `mapping`                         | `renderMapping`            | `MappingStep`              | `useRawMappingTable`, `useRawMappingRow`, `useRawMappingSuggest`, `useRawImportAction` |
| `process`                         | `renderProcess`            | `ProcessStep`              | `useRawProgress`, `useRawStatus`, `useRawAbort` |
| `result`                          | `renderResult`             | `ResultStep`               | `useRawDataTable`, `useRawTableHead/Body/Row`, `useRawCell`, `useRawErrorBadge`, `useRawPagination`, `useRawFilterToggle`, `useRawExport`, `useRawPersistence` |
| `error`                           | `renderError`              | `ErrorStep` (o reutilizar Idle) | `useRawStatus` (errorDetail) |

El orquestador configurará `RawImporterRoot` y pasará estos steps a `RawImporterWorkflow` por defecto; el usuario podrá sobrescribir cualquier slot.

---

## 3. Estructura de archivos objetivo

Ajustada a la convención del Step 01 y a las Golden Rules (className, style, ref, clases `ris-*`, tema Tailwind).

```text
src/
├── components/
│   ├── ui/                           # Atómicos sin lógica de importación
│   │   ├── Button.tsx
│   │   ├── Badge.tsx
│   │   ├── Table.tsx                  # Table, TableHead, TableBody, TableRow, TableCell
│   │   ├── Progress.tsx
│   │   ├── Select.tsx                # Para mapeo (dropdown column → field)
│   │   └── Input.tsx
│   │
│   ├── importer/
│   │   ├── index.ts                  # Re-exports del importer
│   │   ├── TailwindImporter.tsx      # Orquestador (RawImporterRoot + RawImporterWorkflow + slots)
│   │   │
│   │   ├── steps/                    # Un componente por fase (qué se ve cuándo)
│   │   │   ├── IdleStep.tsx
│   │   │   ├── MappingStep.tsx
│   │   │   ├── ProcessStep.tsx
│   │   │   ├── ResultStep.tsx
│   │   │   └── ErrorStep.tsx
│   │   │
│   │   └── parts/                   # Piezas granulares reutilizables
│   │       ├── FilePicker.tsx        # Drop zone + input (useRawFilePicker)
│   │       ├── MappingTable.tsx      # Tabla de mapeo (useRawMappingTable + rows)
│   │       ├── MappingRow.tsx        # Fila: headerOriginal + select + suggest (useRawMappingRow, useRawMappingSuggest)
│   │       ├── ImportActionButton.tsx # Botón "Importar" (useRawImportAction)
│   │       ├── ProgressDisplay.tsx   # Barra + mensaje (useRawProgress, useRawStatus)
│   │       ├── AbortButton.tsx       # Cancelar (useRawAbort)
│   │       ├── DataGrid.tsx          # Contenedor tabla resultado (useRawDataTable, TableHead/Body)
│   │       ├── GridCell.tsx          # Celda con estados (useRawCell) — el más complejo
│   │       ├── ErrorBadge.tsx        # Mensaje de error celda/fila (useRawErrorBadge)
│   │       ├── ResultToolbar.tsx     # Filtro + export (useRawFilterToggle, useRawExport)
│   │       ├── Pagination.tsx        # Paginación (useRawPagination)
│   │       └── PersistenceBanner.tsx # Recuperar / limpiar sesión (useRawPersistence)
│   │
│   └── (TailwindImporter puede vivir en components/ o en components/importer/ según preferencia; Step 01 lo pone en components/TailwindImporter.tsx)
│
├── utils/
│   └── cn.ts                        # clsx + tailwind-merge para personalización
│
└── index.ts
```

---

## 4. Descripción de archivos clave

### 4.1 TailwindImporter.tsx (orquestador)

- **Responsabilidad:** Punto de entrada que el usuario final importa. Configura `RawImporterRoot` (layout, engine, persist, stages, etc.) y renderiza `RawImporterWorkflow` pasando los componentes estilizados como slots.
- **Props:** Las mismas que `useRawImporterRoot` (layout, engine, persist, persistKey, fuzzyMatch, editingEnabled, stages, autoApplyMappingWhenMismatchesAtMost, showErrorWhenMismatchesAbove) más:
  - **Slots opcionales:** `renderIdle?`, `renderMapping?`, `renderProcess?`, `renderResult?`, `renderError?` para que el usuario reemplace cualquier fase.
  - **Labels/idioma:** opcionalmente `labels?` (ej. `{ import?: string; abort?: string; ... }`) para que el usuario defina los textos visibles sin hardcodear; se pasan a los steps/parts que los usen.
  - **className?, style?, ref** (Golden Rules).
- **Comportamiento:** Si no se pasa un slot, se usa el step por defecto (IdleStep, MappingStep, etc.). Así se mantiene “llave en mano” con opción de reemplazo total por fase.
- **Contrato DOM:** Contenedor con clase estable, ej. `ris-tailwind-importer`.

### 4.2 utils/cn.ts

- **Propósito:** Fusionar clases por defecto de la librería con las que el usuario pase por `className` (y, si aplica, `slotClass`, `containerClass`), respetando Tailwind (evitar duplicados y conflictos).
- **Implementación:**

```ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

- **Uso:** En todos los componentes que acepten `className` o clases por parte: `cn('ris-grid-cell', baseStyles, className)`.

### 4.3 parts/GridCell.tsx (el más complejo)

- **Responsabilidad:** Renderizar una celda de la tabla de resultado; aplica la lógica visual según el estado que devuelve `useRawCell` (value, errors, isPending, isEditing, getCellProps, getEditInputProps, getErrorProps).
- **Estados visuales (solo tema Tailwind, sin colores hardcodeados):**

| Estado     | Clases / criterio                                                                 |
|-----------|-------------------------------------------------------------------------------------|
| Default   | Borde neutro (ej. `border-transparent` o `border-default` si existe en theme).     |
| Error     | Fondo y texto de “error” del theme; anillo de error (ej. `bg-red-50 text-red-700 ring-1 ring-red-200` → o equivalentes del theme Tailwind: `bg-red-50`, etc.). |
| Pending   | Indicador de carga (ej. `animate-pulse`, fondo neutro claro `bg-slate-100`).       |
| Editing   | Anillo de foco (ej. `ring-2 ring-blue-500 z-10` o `ring-2 ring-primary` si se usa variable). |

- **Props:** Aceptar `className`, `style`, `ref`; opcionalmente `classes?: { cell?, input?, error? }` para sobrescribir por parte (Golden Rules).
- **Contrato DOM:** `getCellProps` del Raw ya aplica `role="gridcell"`, `aria-invalid`, `data-pending`; el componente debe aplicar esas props al nodo y añadir clases según estado. Clase estable: `ris-grid-cell`.

### 4.4 steps/MappingStep.tsx

- **Responsabilidad:** Gestionar la interfaz de “match” entre columnas del archivo y el esquema (Layout). Usa `useRawMappingTable` para las filas y por cada una `useRawMappingRow` + opcionalmente `useRawMappingSuggest`; `useRawImportAction` para el botón “Importar”.
- **Composición:** Contenedor (step) que incluye:
  - `MappingTable` (o equivalente) con las filas de mapeo.
  - `ImportActionButton`.
- **Props:** `className?`, `style?`, `ref?`; opcionalmente slots para reemplazar tabla o botón por componentes custom.
- **Contrato DOM:** Clase estable, ej. `ris-mapping-step`.

### 4.5 Resto de steps (IdleStep, ProcessStep, ResultStep, ErrorStep)

- **IdleStep:** Usa `FilePicker` (useRawFilePicker). Contenedor con clase `ris-idle-step`.
- **ProcessStep:** Usa `ProgressDisplay` y `AbortButton`. Clase `ris-process-step`.
- **ResultStep:** Debe estar envuelto en `RawViewPhaseProvider` (según ai-context). Incluye `ResultToolbar`, `DataGrid` (con `RawDataTableProvider`, `useRawTableHead/Body/Row`, `GridCell`, `ErrorBadge`), `Pagination`, `PersistenceBanner`. Clase `ris-result-step`.
- **ErrorStep:** Muestra mensaje de error (useRawStatus.errorDetail) y opción de reintentar (mismo contenido que idle o botón “Reintentar”). Clase `ris-error-step`.

### 4.6 Partes (parts/) restantes

- **FilePicker:** getRootProps + getInputProps; estados isDragging. Clases `ris-file-picker`, `ris-file-picker-root`.
- **MappingTable / MappingRow:** Tabla de cabecera original + select por fila; MappingSuggest como badge opcional. Clases `ris-mapping-table`, `ris-mapping-row`.
- **ImportActionButton:** disabled + runImport. **Label configurable** (prop ej. `label?: string`), sin hardcodear "Import"/"Importar". Clase `ris-import-action-button`.
- **ProgressDisplay:** progressRef / onProgress; barra y texto. Clase `ris-progress-display`.
- **AbortButton:** abort(). Clase `ris-abort-button`.
- **DataGrid:** Tabla virtualizable; cabeceras + filas con GridCell. Clase `ris-data-grid`.
- **ErrorBadge:** error + message/translateError. Clase `ris-error-badge`.
- **ResultToolbar, Pagination, PersistenceBanner:** clases `ris-result-toolbar`, `ris-pagination`, `ris-persistence-banner`.

Todos los parts exponen **className, style, ref** y, donde aplique, **classes** por sub-elemento.

---

## 5. Slots y personalización

- **Orquestador:**  
  `TailwindImporter` recibe opcionalmente `renderIdle`, `renderMapping`, `renderProcess`, `renderResult`, `renderError`. Si se pasan, se usan en lugar del step por defecto; si no, se usan IdleStep, MappingStep, etc.
- **Atomicidad:**  
  Los componentes en `parts/` y `ui/` se exportan para que quien quiera montar la interfaz desde cero con hooks Raw pueda usar solo los estilos base (GridCell, Button, Table, etc.) y componer a mano.

---

## 6. Labels e idioma (no hardcodear texto)

- **Condición:** El usuario debe poder customizar todo texto orientado a idioma; no hardcodear etiquetas como "Import" / "Importar" ni otros strings visibles.
- **Alcance:** Cualquier part o step que muestre texto al usuario (p. ej. botón de acción principal, placeholders, mensajes) debe aceptar el texto por prop (o slot) en lugar de valor fijo.
- **Implementación en React:** Mantenerlo natural y fácil:
  - Props de tipo `string` opcionales con valor por defecto razonable (ej. `importButtonLabel?: string` con default `"Import"`) para retrocompatibilidad y uso sin config.
  - Donde haya varios textos, un objeto opcional (ej. `labels?: { import?: string; abort?: string; ... }`) que el usuario pueda sobrescribir parcialmente.
  - Los componentes que rendericen ese texto (p. ej. `ImportActionButton`) recibirán la prop y la mostrarán; el orquestador (`TailwindImporter`) podrá exponer esas props y pasarlas a los steps/parts.
- **Ejemplo de uso:** `<ImportActionButton label="Importar" />` o `<TailwindImporter labels={{ import: "Importar" }} />` para que el flujo se vea en el idioma elegido sin tocar código interno.

---

## 7. Tema y estilos (Golden Rules)

- No hardcodear colores; usar **solo utilidades y colores del theme por defecto de Tailwind** (ej. `red-50`, `red-700`, `slate-100`, `blue-500`, o variables de tema si el proyecto las define).
- En GridCell (y en general), preferir nombres semánticos del theme (ej. `ring-red-200` para error) en lugar de hex o colores custom hasta que el tema los exponga.

---

## 8. Checklist del Step 02 (solo plan)

- [x] Documento step-02-components-plan.md revisado y alineado con ai-context Raw (ver §0).
- [ ] Estructura de carpetas `src/components/ui`, `src/components/importer/steps`, `src/components/importer/parts`, `src/utils` definida.
- [ ] Orquestador (TailwindImporter) especificado con props y slots.
- [ ] utils/cn.ts especificado (clsx + tailwind-merge).
- [ ] GridCell especificado con estados Default / Error / Pending / Editing y clases Tailwind.
- [ ] MappingStep y resto de steps descritos con hooks Raw que consumen.
- [ ] Parts listados con responsabilidad y clases DOM `ris-*`.
- [ ] Principio de slots y atomicidad documentado.
- [ ] Labels/idioma: condición documentada (§6); sin hardcodear "Import"/"Importar"; usuario puede elegir textos vía props/labels; orquestador y parts (ej. ImportActionButton) especificados para ello.

**Siguiente paso:** Step 03 — Implementación (por ejemplo: utils/cn, ui base, luego orquestador y steps/parts).
