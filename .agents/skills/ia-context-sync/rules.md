---
description: Golden Rule — Sincronización de documentación de contexto (architecture, devlog, history, ia-context). Obligatorio al inicio y al final de cada tarea.
globs: "**/*"
alwaysApply: true
---

# IA Context Sync — Golden Rule

Esta regla es **obligatoria**. El agente **DEBE** usar los archivos de contexto como referencia y mantenerlos sincronizados.

## Archivos de contexto

- **Architecture:** `Architecture.md` (típicamente `.cursor/Architecture.md` o `.cursor/docs/Architecture.md`) — visión, estructura, flujo, módulos, Construction Steps, estado actual. Ver abajo **Estructura de Architecture.md** y **Anclas**.
- **Devlog:** `devlog.md` o `.cursor/devlog.md` — diario cronológico: qué se hizo, archivos tocados, bloqueos, próximos pasos. Entrada: `### YYYY-MM-DD`, Qué, Archivos, Notas.
- **History:** `history.md` o `.cursor/history.md` (o `CHANGELOG.md`) — decisiones técnicas e implementación (ADRs): título, fecha, estado, contexto, decisión, consecuencias.
- **IA context:** `ia-context.md` (en la raíz del repo) — **resumen compilado** de todo lo que la IA necesita para **implementar** este repositorio o **usarlo**: solo lo imprescindible (API, getters, estado, acciones por hook; por hook: retorno, parámetros, contrato DOM, ejemplo). Es el contrato para otra IA o integrador. **Debe existir** además de los anteriores y **actualizarse** siempre que cambie algo relacionado (hooks, tipos públicos, pipeline, API).

### Si los archivos no existen

**MUST:** Si alguno de los archivos de contexto (Architecture.md, devlog.md, history.md, ia-context.md) **no existe**, el agente **DEBE crearlo**. Usar la estructura y plantillas indicadas en esta regla (p. ej. para Architecture.md la sección **Estructura de Architecture.md**; para devlog/history/ia-context, el contenido mínimo descrito en cada ítem anterior). No omitir la creación: un documento vacío o con plantilla inicial es preferible a su ausencia.

---

## Estructura de Architecture.md (plantilla y anclas)

El **Architecture.md** es el esquema de pasos y estado del proyecto. Debe seguir una estructura coherente para que las actualizaciones (anclas) tengan siempre el mismo sitio. Estructura recomendada:

1. **Cabecera** — Título (p. ej. `# Architecture — @nombre-proyecto`), una línea de descripción (qué es la lib/repo, enfoque: hooks-first, headless, etc.). Indicar que se actualiza cuando cambien features o estructura.

2. **Documentos de sincronización (obligatorios)** — Tabla de los **cuatro documentos** (devlog, history, ia-context, Architecture) con: **Documento**, **Propósito**, **Cuándo actualizar**. Incluir referencia a la regla que define la Golden Rule (p. ej. `.cursor/rules/project-rules.mdc` o `ia-context-sync.mdc`). Frase de cierre: mantener los cuatro al día evita pérdida de contexto y permite que otra IA o equipo continúe con solo leer ia-context y Architecture.

3. **Visión** — Enfoque de alto nivel (p. ej. "Hooks-First Headless", engine externo, entrada de configuración). Una sección corta.

4. **Pilares / Categorías** — Tablas que definen qué entrega cada capa (estado, acciones, contrato DOM); **hooks por fase** (Entrada, Feedback, Datos, Salida, etc.) con nombre del hook y responsabilidad breve; **wrappers opcionales** si aplica; **orquestador** si aplica (máquina de estados, qué se muestra por estado).

5. **Secciones por tema** — Layout como parámetro, consumo (hooks primero; wrappers/orquestador opcionales), estrategia prop-getters, render props, customización, virtualización, a11y, mapping experience, telemetría/errores, corrección de errores (optimistic UI, pending), etc. Cada tema en su propia sección con tablas o listas cuando ayuden.

6. **Flujo de negocio (resumen)** — Tabla: Paso → Hook de la lib → Hook/API del Core. Resumen ejecutivo del flujo.

7. **Estructura de archivos y Public API** — Árbol de carpetas bajo `src/` (p. ej. `shared/`, `hooks/`, `components/`). Qué exporta el `index.ts` (orden: hooks, reexport headless, provider, wrappers, tipos). Qué **no** se exporta. Tabla: Ruta → Contenido.

8. **Construction Steps** — Tabla: **Step**, **Archivo** (enlace al doc del paso, p. ej. `Construction Steps/step-01-settings.md`), **Descripción** breve, **Estado** (Completado / En curso / Pendiente). Plan de construcción por pasos; cada step tiene su checklist en su propio archivo.

9. **Estado actual** — Lista en prosa o viñetas: qué está implementado por step (artefactos Step 1, Step 2, …), prioridad actual, documentación. Es el "snapshot" que se actualiza al cerrar cada tarea.

10. **Dependencias / Contrato externo** — Engine o lib externa (nombre, repo), pipeline en el Core (p. ej. Parser → Convert → Sanitizer → Validator → Transform), enlace al contrato (ia-context del headless o equivalente).

**Anclas (dónde insertar actualizaciones):**

| Cambio | Dónde actualizar en Architecture.md |
|--------|-------------------------------------|
| Nueva o renombrada carpeta / módulo | **Estructura de archivos** (árbol, tabla Ruta → Contenido) |
| Cambio de pipeline o flujo | **Flujo de negocio**, **Visión** o sección de Data flow |
| Nuevo hook o cambio de responsabilidad de hook | Tabla de **hooks por fase** (Pilares / Categorías) |
| Nuevo wrapper u orquestador | Sección **Wrappers** u **Orquestador**; tabla de flujo por estado |
| Nuevo paso de construcción o step completado | **Construction Steps** (fila en la tabla); **Estado actual** (artefactos y estado del step) |
| Cambio en documentos obligatorios o regla | Tabla **Documentos de sincronización** |
| Nueva dependencia o contrato externo | **Dependencias / Contrato externo** |

---

## Al INICIO de cada sesión o tarea (audit)

**MUST:**

1. **Comprobar** si existen los archivos de contexto (Architecture.md, devlog.md, history.md, ia-context.md). **Si alguno no existe, crearlo** antes de continuar (ver sección "Si los archivos no existen").
2. **Leer** `Architecture.md` (o equivalente) para tener el panorama actual: estructura de carpetas, flujo de datos, responsabilidades.
3. **Leer** las **últimas entradas** de `history.md` y `devlog.md` para entender decisiones recientes y estado actual.
4. **No asumir** el estado del codebase; verificar desde estos documentos.
5. **Incluir en el plan/todos** las actualizaciones de documentación que la tarea requiera (architecture, devlog, history, ia-context), de modo que la fase de documentación no se omita.

---

## Durante la tarea (referencia y plan)

**MUST:**

1. **Usar** `Architecture.md` para referenciar carpetas, módulos y flujo al proponer o implementar cambios.
2. **Añadir a la lista de todos** (checklist/task list) los ítems de actualización de documentación correspondientes a la tarea (p. ej. "Actualizar Architecture.md con nuevo módulo", "Entrada en history.md", "Actualizar ia-context.md si cambia API").
3. Si la tarea implica **planificación** o pasos de construcción: actualizar **Architecture.md** y, si aplica, el documento de pasos correspondiente en `.cursor/docs/Construction Steps/` (o equivalente).

---

## Al FINAL de cada tarea — Fase de documentación (post-implementación)

Después de implementar cualquier feature, hook, utilidad, tipo o cambio de pipeline, **MUST** ejecutar la fase de documentación:

### 1. Architecture.md

**MUST** actualizar según la **tabla de Anclas** de la sección "Estructura de Architecture.md": carpeta/módulo → Estructura de archivos; pipeline/flujo → Flujo de negocio / Visión; nuevo hook → tabla hooks por fase; nuevo wrapper/orquestador → Wrappers/Orquestador; step nuevo o completado → Construction Steps + Estado actual; documentos o regla → Documentos de sincronización; dependencia → Dependencias/Contrato externo.

### 2. History / CHANGELOG

**MUST** crear o actualizar `history.md` (o `CHANGELOG.md`) con un **resumen breve** por cambio lógico: qué cambió, por qué, qué archivos afectó. Una entrada por cambio.

### 3. Devlog

**MUST** escribir en `devlog.md` un **resumen corto** por hito o paso completado: fecha, feature añadido, cambios de estado global, decisiones técnicas clave.

### 4. ia-context.md (resumen compilado para la IA)

**Debe existir** en la raíz del repositorio. Contiene **solo** lo que la IA necesita para **implementar** o **usar** el repo: resumen compilado de API, contratos, flujo y superficie pública.

**MUST** actualizar cuando se añada o cambie algo relacionado:

- Un **Hook público**.
- Un **tipo de datos público** (interface/type consumido por la superficie de la librería).
- **Lógica de pipeline en core**.
- Cualquier cambio que afecte cómo se implementa o se usa el repositorio.

Mantener en `ia-context.md`: API surface, contratos de datos, orden del pipeline, advertencias de seguridad y superficie de tipos pública. Es la referencia para implementadores externos y otros agentes. **Actualizarlo igualmente cuando cambie algo relacionado** con el uso o la implementación del repo.

### 5. How-to y documentación de usuario

Si el cambio es **visible al usuario** (validadores, transformadores, layout, APIs de registro, etc.): actualizar o crear `docs/how-to.md` o `docs/how-to-<contexto>.md` según corresponda. Solo cambios de comportamiento usuario; no es obligatorio para cambios puramente internos.

---

## Sincronización al continuar (sync prompt)

Si el usuario ejecuta un **sync prompt** (instrucciones en `.cursor/docs/sync-prompt.md` o equivalente):

**MUST** responder resumiendo el estado del proyecto a partir de Architecture.md y las últimas entradas de devlog/history, y proponer el **siguiente paso lógico** del plan de construcción.

---

## Resumen de obligaciones (checklist)

- [ ] **Inicio:** Comprobar que existan los cuatro archivos de contexto; crear los que falten. Leer Architecture + últimas entradas history/devlog; añadir ítems de doc a los todos.
- [ ] **Durante:** Usar Architecture como referencia; tener en todos las actualizaciones de doc.
- [ ] **Final:** Actualizar Architecture (anclas), history, devlog, ia-context.md (si aplica), how-to (si aplica).
- [ ] **Sync:** Resumir estado y proponer siguiente paso cuando se pida.

No dar por cerrada una tarea hasta que la fase de documentación esté cumplida.
