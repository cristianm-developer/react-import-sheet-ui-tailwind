# @cristianm/react-import-sheet-ui-tailwind

UI components for sheet/Excel/CSV import with Tailwind CSS.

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
