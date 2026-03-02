# @cristianm/react-import-sheet-ui-tailwind

UI components for sheet/Excel/CSV import with Tailwind CSS. Wrapper over `@cristianm/react-import-sheet-ui-raw` with Tailwind styling.

## Features

- **Tailwind components:** TailwindImporterRoot, TailwindFilePicker, TailwindMappingTable, TailwindMappingRow, TailwindMappingSuggest, TailwindImportAction, TailwindProgressDisplay, TailwindStatusIndicator, TailwindAbortButton
- **Pre-designed orchestrator:** TailwindImporterWorkflow — full flow (idle → mapping → process → result/error) with slots for customization
- **Auto-convert:** TailwindImporterWorkflow triggers headless `convert()` automatically; for custom workflows use `useAutoConvert()` (or call `useConvert().convert()` manually)
- **Theme & rounded:** Configurable via `rounded` and `theme` (primary, secondary, tertiary, red, green, warning); propagation via ImporterThemeProvider
- **Composable or custom:** Use the orchestrator as-is or compose individual components with your own layout
- **Subpath exports:** Import only what you need — `@cristianm/react-import-sheet-ui-tailwind/components`, `/hooks`, `/shared`
- **Storybook DX:** Downloadable CSV fixtures and scenario buttons to test mapping/extras/missing/invalid/many/empty flows

## Usage

### Orquestador pre-diseñado

```tsx
import {
  TailwindImporterRoot,
  TailwindImporterWorkflow,
} from "@cristianm/react-import-sheet-ui-tailwind";

const layout = {
  name: "Demo",
  version: "1",
  fields: {
    name: { name: "Name", valueType: "string" },
    email: { name: "Email", valueType: "string" },
  },
};

<TailwindImporterRoot layout={layout} engine="auto">
  <TailwindImporterWorkflow theme={{ rounded: "lg" }} />
</TailwindImporterRoot>;
```

### Orquestador propio (componentes separados)

```tsx
import {
  TailwindImporterRoot,
  TailwindFilePicker,
  TailwindMappingTable,
  TailwindMappingRow,
  useAutoConvert,
  useStatusView,
} from "@cristianm/react-import-sheet-ui-tailwind";
// O importar solo componentes:
// import { TailwindFilePicker } from "@cristianm/react-import-sheet-ui-tailwind/components";
// import { useStatusView } from "@cristianm/react-import-sheet-ui-tailwind/hooks";

function MyWorkflow() {
  // When building a custom workflow (not using TailwindImporterWorkflow),
  // you must trigger headless convert() after processing a file.
  useAutoConvert();
  const { view } = useStatusView();
  if (view === "idle") return <TailwindFilePicker>{(s) => <span>Drop file</span>}</TailwindFilePicker>;
  if (view === "mapping") return <TailwindMappingTable>{(s) => /* ... */}</TailwindMappingTable>;
  // ...
}
```

## Storybook

Run `npm run storybook` to explore the components. Stories include:

- **FullImplementation** — complete implementation mirroring the Raw FullImplementation: RawErrorBoundary, TailwindImporterRoot, TailwindImporterWorkflow, phase progress panel, CSV sample download buttons, and full controls (fuzzyMatch, editingEnabled, stages, autoApplyMappingWhenMismatchesAtMost, showErrorWhenMismatchesAbove, cellErrorPlacement, onSubmit)
- **TailwindImporterWorkflow** — full flow with layout, rounded variants (none, sm, md, lg, xl, full), and theme variants (default, custom primary)
  - Includes scenario buttons to load fixtures: `needs-mapping`, `extra-columns`, `missing-columns`, `invalid-data`, `valid-data`, `many-rows`, `empty-data`
- **TailwindImporterRoot** — minimal wrapper with theme propagation
- **TailwindFilePicker** — standalone file picker (inside Root with layout)
- **TailwindMappingTable** — mapping table (load sample to see)
- **TailwindMappingRow** — mapping row
- **TailwindMappingSuggest** — fuzzy match badge
- **TailwindImportAction** — import button
- **TailwindProgressDisplay** — progress bar (during process)
- **TailwindStatusIndicator** — status text (during process)
- **TailwindAbortButton** — cancel button (during process)
- **CSV Samples** (`Samples/CSV Samples`) — download CSV fixtures used by stories (see `stories/_fixtures/samples.ts`)

See `ia-context.md` for API details and `stories/` for examples.

## Requirements

- Node.js 20.19+, 22.19+ or 24+
- npm 10+

## Install

```bash
npm install @cristianm/react-import-sheet-ui-tailwind
```

Consumers need React 18+ and Tailwind CSS available (or include the library CSS in their build).

## Scripts

| Script            | Command                 | Description                                   |
| ----------------- | ----------------------- | --------------------------------------------- |
| `build`           | `tsup`                  | Build library (CJS + ESM + types)             |
| `lint`            | `eslint .`              | Run ESLint                                    |
| `lint:fix`        | `eslint . --fix`        | ESLint with auto-fix                          |
| `format`          | `prettier --write .`    | Format code with Prettier                     |
| `format:check`    | `prettier --check .`    | Check format (CI / pre-commit)                |
| `test`            | `vitest`                | Run tests in watch mode                       |
| `test:run`        | `vitest run`            | Run tests once (CI / pre-commit)              |
| `storybook`       | `storybook dev -p 6006` | Storybook 10 (development)                    |
| `build-storybook` | `storybook build`       | Build Storybook (static)                      |
| `commit`          | `cz`                    | Commit with Commitizen (Conventional Commits) |
| `prepare`         | `husky`                 | Install Husky hooks (postinstall)             |

Before each commit, Husky runs: `lint`, `format:check`, `test:run`.

## Publish

To publish under the `@cristianm` scope (public):

```bash
npm publish --access public
```

## License

MIT
