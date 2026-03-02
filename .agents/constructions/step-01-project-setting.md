# Step 01 — Project Setting

**Objetivo:** Definir las bases, reglas y arquitectura del proyecto antes de implementar.

---

## 1. Contexto del proyecto

### Dependencias principales

- **Hook-first:** El proyecto consume la librería headless de UI:
  ```bash
  npm install @cristianm/react-import-sheet-ui-raw react react-dom
  ```
- **Referencia de implementación (IA):**  
  [ai-context.md — react-import-sheet-ui-raw](https://github.com/cristianm-developer/react-import-sheet-ui-raw/blob/main/ai-context.md)  
  Contiene la guía de consumo, hooks, wrappers y contrato DOM. **Usar siempre esta referencia** para implementar y usar la librería correctamente.

### Objetivo del proyecto

Implementar **Tailwind CSS** sobre `@cristianm/react-import-sheet-ui-raw` para ofrecer una **UI estilizada** del mismo flujo (idle → mapping → process → result), manteniendo el patrón hooks-first y permitiendo uso “llave en mano” o composición granular.

---

## 2. Herramientas a integrar

| Herramienta   | Uso en el proyecto                          |
|---------------|---------------------------------------------|
| **ESLint**    | Linter con configuraciones recomendadas     |
| **Prettier**  | Formato de código                           |
| **Husky**     | Hooks Git: ejecutar linter y tests pre-commit |
| **Commitizen** | Reglas y estándar de mensajes de commit   |
| **Vitest**    | Tests unitarios                             |
| **Storybook** | Documentación y desarrollo de componentes   |
| **tsup**      | Build: CommonJS + ESM                       |

Todas deben quedar integradas y coherentes entre sí (pre-commit, scripts, CI-friendly).

---

## 3. Configuraciones objetivo

- **Linter:** Configuración recomendada (TypeScript + React), alineada con Prettier (sin conflictos).
- **Commitizen:** Adoptar convención de commits (ej. Conventional Commits) y usarla en el flujo de commit.
- **Husky:** En `pre-commit`: ejecutar linter y `vitest`; solo permitir commit si ambos pasan.
- **tsup:** Salida dual:
  - **CommonJS** (`.cjs` / `main`)
  - **ES Module** (`.mjs` / `module`)
  - Entry desde `/src`; salida en `/dist`.

---

## 4. Estructura de carpetas (convenciones)

| Convención        | Regla                                                                 |
|-------------------|-----------------------------------------------------------------------|
| **Código fuente** | Todo en `/src`.                                                       |
| **Build**         | Salida en `/dist`.                                                    |
| **Stories**       | Carpeta `stories/` en **root** del proyecto (no dentro de `src`).    |
| **Tests**         | Co-ubicados con el archivo fuente: mismo nombre + sufijo `.test` (ej. `Button.tsx` → `Button.test.tsx`). |

---

## 5. Arquitectura: componentes compuestos + Tailwind

La librería de UI se basa en **componentes compuestos**: el usuario puede usar un orquestador “llave en mano” o montar sus propias pantallas con piezas estilizadas.

### Estructura objetivo en `/src`

```text
src/
├── components/
│   ├── ui/                     # Componentes atómicos Tailwind
│   │   ├── Button.tsx
│   │   ├── Badge.tsx
│   │   ├── Table.tsx
│   │   └── Progress.tsx
│   │
│   ├── importer/               # Implementación visual de la lib Raw
│   │   ├── index.ts            # Export principal (TailwindImporter)
│   │   ├── context/            # Opcional: contexto para temas Tailwind
│   │   │   └── ThemeContext.tsx
│   │   │
│   │   ├── steps/              # Componentes por fase del pipeline
│   │   │   ├── IdleStep.tsx    # useRawFilePicker
│   │   │   ├── MappingStep.tsx # useRawMappingTable / useRawMappingRow
│   │   │   ├── ProcessStep.tsx # useRawProgress / useRawStatus
│   │   │   └── ResultStep.tsx  # useRawDataTable / paginación
│   │   │
│   │   └── parts/              # Piezas granulares para personalización
│   │       ├── DataGrid.tsx    # Tabla principal estilizada
│   │       ├── MappingRow.tsx  # Fila de mapeo con selectores
│   │       ├── GridCell.tsx    # Celda (error, edición)
│   │       └── Toolbar.tsx     # Filtros y exportación
│   │
│   └── TailwindImporter.tsx    # Orquestador (usa RawImporterWorkflow)
│
├── hooks/                      # Hooks de conveniencia (ej. useTheme)
├── utils/                      # twMerge, clsx, formateadores
└── index.ts                    # Entry point de la librería
```

### Principios

- **ui/:** Componentes base reutilizables (Button, Badge, Table, Progress) sin lógica de importación.
- **importer/:** Toda la lógica visual del flujo de importación; consume hooks y wrappers de `@cristianm/react-import-sheet-ui-raw` según [ai-context.md](https://github.com/cristianm-developer/react-import-sheet-ui-raw/blob/main/ai-context.md).
- **TailwindImporter:** Punto de entrada de alto nivel que usa internamente `RawImporterWorkflow` (o equivalente) y aplica los steps/parts con estilos Tailwind.

---

## 6. Checklist del Step 01 (solo plan)

- [ ] Repo inicializado con `package.json` y dependencias (raw, react, react-dom, tailwind, etc.).
- [ ] ESLint + Prettier configurados e integrados.
- [ ] Husky + pre-commit: lint + Vitest.
- [ ] Commitizen integrado (commit msg estándar).
- [ ] Vitest configurado; convención de tests co-ubicados (`.test.tsx`/`.test.ts`).
- [ ] Storybook configurado con `stories/` en root.
- [ ] tsup configurado: entrada `src`, salida `dist` (CJS + ESM).
- [ ] Estructura de carpetas `/src` creada según la arquitectura anterior (vacía o con placeholders).
- [ ] Referencia [ai-context.md](https://github.com/cristianm-developer/react-import-sheet-ui-raw/blob/main/ai-context.md) documentada como guía de implementación.
- [ ] **Publicación npm:** metadata y scripts listos para `npm publish --access public`.
- [ ] **.gitignore:** excluir `node_modules/` y `dist/`; **incluir** `.agents/` y `.cursor/` (se suben al repo).

---

## 7. Publicación en npm (público)

Para subir el paquete a npm como **público** (incluido si el nombre es con scope, ej. `@cristianm/...`):

### Metadata obligatoria en `package.json`

| Campo | Uso |
|-------|-----|
| **repository** | URL del repo (GitHub/GitLab) para que npm muestre el enlace "Repository". |
| **homepage** | Página principal del proyecto (puede ser el README en GitHub). |
| **bugs** | URL de issues (ej. `https://github.com/user/repo/issues`). |
| **keywords** | Array de palabras clave para búsqueda en npm. |
| **license** | Licencia (ej. `MIT`, `ISC`). |
| **author** | Autor (nombre, email opcional, URL opcional). |

### Publicación con scope

Si el nombre es **scoped** (`@cristianm/react-import-sheet-ui-tailwind`), por defecto npm publica como **restricted** (de pago). Para publicar **gratis y público**:

```json
"publishConfig": {
  "access": "public"
}
```

### Contenido publicado

- **files:** Mantener `["dist"]` para que solo se suba el build (no `src/`, tests ni configs).
- npm incluye siempre `README`, `LICENSE` y `package.json` en el tarball.

### Scripts recomendados

- **prepublishOnly:** Ejecutar tests y build antes de cada `npm publish`, para no publicar sin build o con tests rotos.

  ```json
  "prepublishOnly": "npm run test:run && npm run build"
  ```

### Comando de publicación

```bash
npm run build          # por si acaso
npm publish --access public
```

Si existe `publishConfig.access: "public"`, basta con:

```bash
npm publish
```

---

## 8. .gitignore

- **Excluir:** `node_modules/`, `dist/`, `coverage/`, `.storybook-static/`, archivos de entorno (`.env*`), logs y cache.
- **Incluir (no ignorar):** `.agents/` y `.cursor/` se suben al repositorio para mantener reglas, skills y documentación de contexto versionados.

---

**Siguiente paso:** Step 02 (a definir según tu flujo de constructions).
