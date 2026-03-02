# @cristianm/react-import-sheet-ui-tailwind

Capa de UI con **Tailwind CSS** sobre [@cristianm/react-import-sheet-ui-raw](https://github.com/cristianm-developer/react-import-sheet-ui-raw). Ofrece componentes estilizados del flujo de importación (idle → mapping → process → result), manteniendo el patrón hooks-first y permitiendo uso “llave en mano” o composición granular.

## Referencia de implementación (IA y desarrolladores)

**Toda la lógica y la API del flujo de importación provienen de la librería headless.** Esta lib solo añade presentación (Tailwind).

- **Documento de referencia:** [ai-context.md — react-import-sheet-ui-raw](https://github.com/cristianm-developer/react-import-sheet-ui-raw/blob/main/ai-context.md)  
  Contiene la guía de consumo, hooks, wrappers y contrato DOM. **Usar siempre esta referencia** para implementar o extender componentes correctamente.

## Instalación

```bash
npm install @cristianm/react-import-sheet-ui-tailwind @cristianm/react-import-sheet-ui-raw react react-dom
```

## Uso (cuando esté implementado)

```tsx
import { TailwindImporter } from "@cristianm/react-import-sheet-ui-tailwind";
// Uso del orquestador con estilos Tailwind
```

## Scripts

| Script | Descripción |
|--------|-------------|
| `npm run build` | Build con tsup (CJS + ESM en `dist/`) |
| `npm run dev` | Build en watch |
| `npm run lint` | ESLint sobre `src` |
| `npm run format` | Prettier sobre `src` |
| `npm run test` | Vitest (watch) |
| `npm run test:run` | Vitest una sola vez |
| `npm run storybook` | Storybook en puerto 6006 |
| `npm run commit` | Commit con Commitizen (Conventional Commits) |

## Estructura

- `src/` — Código fuente (componentes ui, importer, hooks, utils).
- `stories/` — Stories de Storybook (en root).
- Tests co-ubicados: `*.test.tsx` / `*.test.ts` junto al archivo fuente.

## Publicación npm

El paquete está preparado para publicar en npm como **público** (ver Step 01, sección 7). Requisitos:

- `repository`, `homepage`, `bugs`, `keywords`, `license`, `author` y `publishConfig.access: "public"` en `package.json`.
- `prepublishOnly` ejecuta tests y build antes de cada `npm publish`.

```bash
npm publish
```

## Documentación del proyecto

- [Architecture.md](./Architecture.md) — Visión, capas, flujo, Construction Steps.
- [ia-context.md](./ia-context.md) — Resumen para IA (API, contratos, estado).
