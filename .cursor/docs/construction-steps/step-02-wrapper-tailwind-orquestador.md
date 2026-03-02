# Step 2 — Wrapper Tailwind y orquestador

Documentación del **funcionamiento e implementación** de la capa UI con Tailwind para **@cristianm/react-import-sheet-ui-tailwind**: esta librería es **solo un wrapper** sobre los componentes y hooks que expone **@cristianm/react-import-sheet-ui-raw**, estructurándolos con Tailwind y permitiendo al usuario añadir sus propias clases, armar su propio orquestador o usar uno pre-diseñado.

---

## Objetivo

Definir y ejecutar la implementación del wrapper de forma que:

1. **Solo se consuman** los componentes/hooks expuestos por [react-import-sheet-ui-raw](https://github.com/cristianm-developer/react-import-sheet-ui-raw) (referencia: [ai-context.md](https://github.com/cristianm-developer/react-import-sheet-ui-raw/blob/main/ai-context.md)).
2. **Se estructure la presentación** con Tailwind CSS (clases utilitarias, sin imponer markup rígido).
3. **Se permita al usuario** añadir sus propias clases (por ejemplo `className`, `style`) en los puntos de extensión que la Raw ya ofrece.
4. **Se ofrezcan dos caminos de uso:**
   - **Orquestador propio:** el usuario compone los componentes Tailwind que exponemos, con todas las features y componentes funcionando, a su gusto.
   - **Orquestador pre-diseñado:** un orquestador ya armado (que también añadiremos en este step o en pasos siguientes) para uso “llave en mano”.

La estructura de código sigue **src/components**, **src/hooks** y **src/shared**.

---

## Requisitos previos

- **Step 1 completado:** proyecto configurado (tsup, Tailwind, ESLint, Prettier, Vitest, Storybook, Husky, Commitizen) según [step-01-configuracion-proyecto.md](step-01-configuracion-proyecto.md).
- **Dependencia:** `@cristianm/react-import-sheet-ui-raw` como dependencia (o peer) según la estrategia del Step 1 y del package.json.
- **Referencia canónica:** [ai-context de react-import-sheet-ui-raw](https://github.com/cristianm-developer/react-import-sheet-ui-raw/blob/main/ai-context.md) para nombres de hooks, wrappers, props y contrato DOM.

---

## Naturaleza del wrapper

Esta librería **no implementa lógica de negocio** (headless) ni reimplementa los hooks core de importación de la Raw. Su rol es:

| Qué hace | Qué no hace |
|----------|-------------|
| Consume hooks y wrappers de **react-import-sheet-ui-raw** | No reimplementa useConvert, useImporter, useStatusView, etc. |
| Aplica **Tailwind** para layout, espaciado, colores, estados (focus, error, disabled) | No sustituye el contrato DOM de la Raw (role, aria-*, data-*) |
| Expone **componentes** que llaman a la Raw y fusionan `className`/`style` del usuario | No cambia la API ni el contrato de la Raw |
| Ofrece un **orquestador pre-diseñado** opcional (vistas idle → mapping → process → result → error) | No obliga a usar ese orquestador; el usuario puede montar el suyo |

Todo lo que existe en el [ai-context de la Raw](https://github.com/cristianm-developer/react-import-sheet-ui-raw/blob/main/ai-context.md) (hooks, wrappers, RawImporterRoot, RawStatusGuard, RawImporterWorkflow, etc.) es la **única fuente de verdad** para comportamiento y datos. Esta lib solo **viste** esos elementos con Tailwind.

**Excepción permitida (DX / orquestación):** se pueden añadir hooks de **conveniencia** (aditivos) que no cambien contratos ni reimplementen lógica, por ejemplo `useAutoConvert()` para disparar `convert()` automáticamente en workflows custom (ver sección "Orquestador propio").

---

## Fuente de componentes: ai-context de la Raw

Los componentes y hooks que debemos “vestir” con Tailwind son los descritos en el ai-context de la Raw. Resumen para este step:

- **Raíz y orquestación:** RawImporterRoot, RawStatusGuard, RawImporterWorkflow (useRawImporterRoot, useStatusView).
- **Entrada:** useRawFilePicker / RawFilePicker.
- **Mapeo:** useRawMappingTable, useRawMappingRow, useRawMappingSuggest, useRawImportAction (y wrappers RawMappingTable, RawMappingRow, RawMappingSuggest, RawImportAction).
- **Proceso:** useRawProgress, useRawStatus, useRawAbort (RawProgressDisplay, RawStatusIndicator, RawAbortButton), RawErrorBoundary.
- **Datos (grid):** useRawDataTable, useRawTableHead, useRawTableBody, useRawTableRow, useRawCell, useRawErrorBadge (RawDataTableProvider).
- **Vista (paginación, filtro, export, persistencia):** RawViewPhaseProvider, useRawPagination, useRawFilterToggle, useRawExport, useRawPersistence.

Cada componente Tailwind que creemos en **src/components** corresponderá a uno (o una composición) de esos elementos: llamará al hook o wrapper de la Raw y aplicará clases Tailwind, dejando pasar `className` y `style` del usuario donde la Raw lo permita.

---

## Tailwind y clases propias del usuario

- Los componentes de esta lib **deben** aceptar `className` y `style` (y otros props de extensión que la Raw ya soporte) y **fusionarlos** con las clases Tailwind por defecto (por ejemplo con `cn()` o equivalente).
- Criterio: **clases por defecto** para que la UI se vea coherente; **clases del usuario** para personalización sin romper el contrato DOM ni el comportamiento de la Raw.
- No se debe **sobrescribir** props críticos (role, aria-*, data-*, ref, handlers) que vengan de los getters de la Raw; solo añadir presentación.

---

## Estilos por parámetro (theme / variantes)

Los estilos base (rounded, colores) se configuran **por parámetro**, de forma opcional. El usuario puede usar solo clases (`className`), solo parámetros, o ambos.

### Nivel workflow (orquestador pre-diseñado)

El **TailwindImporterWorkflow** (orquestador pre-diseñado) acepta parámetros que se aplican a **todos los hijos**:

| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| `rounded` | `'none' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'full'` (o equivalente) | Valor de border-radius que heredan los componentes hijos (contenedores, botones, inputs, cards). Por defecto puede ser `'lg'` o el que se defina. |
| `theme` (o `colors`) | Objeto con claves abajo | Colores base y semánticos; los hijos los usan para fondos, texto, bordes, estados. |

Si no se pasan, se usan valores por defecto coherentes (p. ej. `rounded-lg` y colores estándar Tailwind o tema extendido de la lib).

### Colores del theme

- **Base:** `primary`, `secondary`, `tertiary` — para botones, fondos, acentos, estados neutros/primarios/secundarios.
- **Semánticos:** `red`, `green`, `warning` — para estados de error (red), éxito (green), advertencia (warning). Se aplican en mensajes, badges, bordes de validación, etc.

Cada clave puede ser una **clase Tailwind** (ej. `primary: 'bg-blue-600 text-white'`) o un **token** que la lib mapee a clases (ej. el usuario pasa `primary: 'blue'` y la lib resuelve a `bg-blue-600`, `text-blue-600`, etc.). La implementación decidirá el contrato exacto (objeto de clases por parte, o tokens + mapa interno).

### Nivel componente

Cada componente Tailwind puede **opcionalmente**:

- Recibir `rounded` y/o `theme` (o leerlos de un **contexto** provisto por el workflow/root), y aplicar las clases correspondientes.
- Si no recibe parámetros de theme, usar valores por defecto de la lib o del contexto si existe.
- Seguir aceptando `className` y `style` para que el usuario sobrescriba o refine; la fusión sigue siendo con `cn()` (clases por defecto + theme + `className` del usuario).

Así, el usuario puede: (1) definir una vez `rounded` y `theme` en el workflow y que todos los hijos lo hereden; (2) o usar componentes sueltos y pasarles `rounded`/`theme`/`className` por separado; (3) o ignorar parámetros y usar solo `className`.

### Resumen

- **Workflow:** parámetros `rounded` y `theme` (primary, secondary, tertiary, red, green, warning) aplicados a todos los hijos.
- **Componentes:** pueden integrarse con esa configuración vía props o contexto (variable/theme opcional), además de `className`/`style`.
- Todo es **opcional**: si no se pasa nada, se usan defaults; el usuario siempre puede sobreescribir con clases propias.

---

## Orquestador: propio vs pre-diseñado

### Orquestador propio

El usuario importa los componentes Tailwind que exponemos (por ejemplo `TailwindImporterRoot`, `TailwindFilePicker`, `TailwindMappingTable`, …) y los compone en su propio árbol, usando **useStatusView** (o el equivalente expuesto) para decidir qué vista mostrar. Todos los componentes y features de la Raw siguen disponibles; el usuario tiene control total del layout y del flujo visual.

**Nota importante:** en un workflow custom, tras `processFile()` hay que disparar `convert()` para entrar en mapping (`convertResult`) o continuar a process/result (`convertedSheet`). Para ello: usar `useAutoConvert()` (hook público de conveniencia) o llamar `useConvert().convert(...)` manualmente.

### Orquestador pre-diseñado

Ofreceremos un **orquestador ya armado** (por ejemplo `TailwindImporterWorkflow` o nombre análogo) que:

- Use internamente los mismos componentes Tailwind (Root, FilePicker, Mapping, Progress, Result grid, Error).
- Respete las mismas vistas (idle, mapping, process, result, error) que describe el ai-context de la Raw.
- Acepte **parámetros de tema** (`rounded`, `theme`/`colors` con primary, secondary, tertiary, red, green, warning) y los propague a todos los hijos para que apliquen el mismo rounded y colores base.
- Permita slots opcionales (renderIdle, renderMapping, etc.) para reemplazar secciones si el usuario lo desea.
- También acepte `className` / `style` en el contenedor para integrarse en el diseño del usuario.

Este orquestador se documentará e implementará en este step (o en un sub-paso) y se integrará en la estructura **src/components** (y si aplica **src/hooks** para un hook de conveniencia).

---

## Estructura de código: src/components, src/hooks, src/shared

| Carpeta | Contenido |
|---------|-----------|
| **src/components** | Componentes UI que envuelven la Raw y aplican Tailwind. Un archivo (o carpeta) por “bloque” lógico (Root, FilePicker, MappingTable, MappingRow, Progress, Status, Abort, DataTable, Pagination, FilterToggle, Export, Persistence, ErrorBoundary, Orquestador pre-diseñado, etc.). |
| **src/hooks** | Hooks de conveniencia que reexporten o compongan hooks de la Raw, si hace falta (por ejemplo para mantener una API estable cuando la Raw cambie). No reimplementar lógica; solo reexport o composición fina. |
| **src/shared** | Utilidades compartidas: `cn()` para clases, constantes de nombres de datos (data-*), tipos reexportados de la Raw que la superficie pública necesite, etc. |

El **punto de entrada** de la librería (por ejemplo `src/index.ts`) exportará componentes, hooks y el orquestador desde estas carpetas, sin exponer detalles internos que no sean parte del contrato público.

---

## Checklist de ejecución (Step 2)

- [x] 1. Definir dependencia en package.json: `@cristianm/react-import-sheet-ui-raw` (y si aplica headless).
- [x] 2. Crear estructura de carpetas: `src/components`, `src/hooks`, `src/shared`.
- [x] 3. Añadir utilidad de clases en `src/shared` (ej. `cn`) y reexports de tipos necesarios.
- [x] 4. Definir contrato de **theme** (rounded, colores: primary, secondary, tertiary, red, green, warning) y mecanismo de propagación (contexto o props); tipos en `src/shared` si aplica.
- [x] 5. Implementar componentes wrapper por bloque (Root, FilePicker, Mapping, Progress, Result, etc.) en `src/components`, aplicando Tailwind, respetando theme/rounded (por contexto o prop opcional) y pasando `className`/`style`.
- [x] 6. Exponer hooks de conveniencia en `src/hooks` si aplica (reexports o wrappers mínimos).
- [x] 7. Implementar orquestador pre-diseñado en `src/components` (todas las vistas y features funcionando) con props `rounded` y `theme` que propaguen a todos los hijos.
- [x] 8. Exportar desde `src/index.ts`: componentes, hooks, orquestador, tipos de theme si son públicos; actualizar `package.json` exports si hace falta.
- [x] 9. Documentar en README y/o ia-context: uso con orquestador propio vs orquestador pre-diseñado; parámetros `rounded` y `theme` (primary, secondary, tertiary, red, green, warning); extensión con clases propias.
- [x] 10. Añadir stories (Storybook) para componentes clave y para el orquestador (incl. variantes de rounded y theme); enlazar desde este doc si aplica.
- [x] 11. Actualizar Architecture.md, devlog.md, history.md e ia-context.md según las reglas de sincronización.

Notas de stories (DX):

- Además de los stories por componente, existe `Samples/CSV Samples` para descargar fixtures CSV usados en los escenarios (mapping/extras/missing/invalid/many/empty).
- Helpers de stories (`LoadSampleButton`, `PhaseGate`) usan samples por escenario (`stories/_fixtures/samples.ts`).

---

## Cómo implementar (resumen)

1. **Por cada elemento del ai-context Raw** que queramos exponer con Tailwind: crear un componente en `src/components` que use el hook o wrapper de la Raw y renderice con Tailwind, fusionando `className`/`style` del usuario.
2. **Nomenclatura:** puede ser prefijo `Tailwind*` (ej. TailwindFilePicker) o nombre de dominio (ej. FilePicker) según convención del proyecto; mantener coherencia con el ai-context para que sea fácil mapear Raw → Tailwind.
3. **Orquestador pre-diseñado:** un único componente (ej. en `src/components/ImporterWorkflow` o `Orchestrator`) que use useStatusView y renderice por vista los componentes Tailwind correspondientes; que acepte `rounded` y `theme` (primary, secondary, tertiary, red, green, warning) y los propague vía contexto (o props) a los hijos; slots opcionales para reemplazo.
4. **Theme y rounded:** proveer un contexto (o equivalente) con `rounded` y colores del theme para que los componentes hijos lo consuman opcionalmente; cada componente fusiona esas clases con las suyas y con `className` del usuario.
5. **Tests:** usar Vitest (y el skill/subagente definidos en el proyecto) para componentes y hooks que tengan lógica mínima; la lógica pesada sigue en la Raw.
6. **Stories:** al menos un story por componente principal y uno para el orquestador completo (incl. variantes de rounded y theme), integrando Tailwind en el preview de Storybook.

---

## Estado

| Paso | Descripción | Estado |
|------|-------------|--------|
| Step 1 | Configuración del proyecto | Completado |
| Step 2 | Wrapper Tailwind y orquestador (este documento) | Completado |

Al completar este step, actualizar la tabla **Construction Steps** y **Estado actual** en `Architecture.md`, y las entradas en `devlog.md` e `ia-context.md`.

---

## Referencias

- [ai-context — react-import-sheet-ui-raw](https://github.com/cristianm-developer/react-import-sheet-ui-raw/blob/main/ai-context.md) — API, hooks, wrappers, orquestador Raw.
- [Step 1 — Configuración del proyecto](step-01-configuracion-proyecto.md) — prerequisito de entorno.
- Architecture — `.cursor/Architecture.md` — Construction Steps y estructura de archivos.
