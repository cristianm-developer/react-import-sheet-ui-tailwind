# Step 1 — Configuración del proyecto

Documentación para ejecutar la configuración inicial del proyecto **@cristianm/react-import-sheet-ui-tailwind**: librería de componentes React publicable en npm, estilizada con Tailwind y con tooling estándar (lint, format, tests, commits).

---

## Objetivo

Tener un monorepo o paquete npm listo para desarrollo con:

- **Nombre y publicación:** `@cristianm/react-import-sheet-ui-tailwind` (público en npm).
- **React** como librería de componentes (react, react-dom).
- **tsup** para build de la librería, configurado para exportar **CommonJS** y **ESM**.
- **Tailwind CSS** (versión actualizada) para estilos.
- **ESLint** para organizar el lint.
- **Prettier** para formato de código.
- **Vitest** para tests unitarios.
- **Storybook 10** para pruebas visuales de componentes.
- **Husky** para ejecutar lint, Prettier y tests unitarios antes de cada commit.
- **Commitizen** para commits bien formateados (Conventional Commits).

---

## Requisitos previos

- **Node.js** 20.19+, 22.19+ o 24+ (recomendado para Storybook 10).
- **npm** 10+.
- Cuenta npm (para publicar el paquete bajo el scope `@cristianm`).

---

## Checklist de ejecución

- [ ] 1. Inicializar proyecto npm con nombre y scope
- [ ] 2. Instalar y configurar React y React DOM
- [ ] 3. Instalar y configurar Tailwind CSS (versión actualizada)
- [ ] 4. Configurar tsup (build: CommonJS + ESM)
- [ ] 5. Configurar ESLint
- [ ] 6. Configurar Prettier
- [ ] 7. Configurar Vitest para tests unitarios
- [ ] 8. Instalar y configurar Storybook 10 para pruebas visuales
- [ ] 9. Configurar Husky (pre-commit: lint, prettier, tests unitarios)
- [ ] 10. Configurar Commitizen para commits convencionales
- [ ] 11. Verificar scripts en `package.json` y documentar en README

---

## 1. Inicializar proyecto npm

```bash
npm init -y
```

Editar `package.json`:

- **name:** `@cristianm/react-import-sheet-ui-tailwind`
- **version:** `0.0.1` (o el que prefieras para la primera publicación)
- **description:** Breve descripción de la librería (ej.: UI para importación de hojas/Excel/CSV con Tailwind).
- **main / module / types / exports:** Se definirán en el paso 4 (tsup); para Step 1 puede dejarse placeholder.
- **files:** Incluir solo lo que se publicará (ej.: `["dist", "README.md"]`).
- **repository / license:** Rellenar si aplica.

Para publicar un paquete con scope público en npm:

```bash
npm publish --access public
```

---

## 2. React y React DOM

Librería de componentes; React y React DOM como dependencias (o peerDependencies según estrategia).

```bash
npm install react react-dom
npm install -D @types/react @types/react-dom
```

En `package.json` definir:

- **peerDependencies** (recomendado para librerías): `"react": "^18.0.0 || ^19.0.0"`, `"react-dom": "^18.0.0 || ^19.0.0"`.
- Opcional: **devDependencies** con versiones concretas para desarrollo y tests.

---

## 3. Tailwind CSS (versión actualizada)

Tailwind v4 es la versión actual. Con Vite (recomendado para librerías):

```bash
npm install -D tailwindcss @tailwindcss/vite
```

Configuración típica en `vite.config.ts` (o el bundler que uses):

- Añadir el plugin `@tailwindcss/vite`.
- En el CSS de entrada usar `@import "tailwindcss"` (sintaxis v4).

Crear un CSS base (ej.: `src/index.css`) que importe Tailwind para que los componentes lo usen. Documentar en el README que los consumidores deben tener Tailwind disponible o incluir este CSS en el build de la librería.

---

## 4. tsup (build: CommonJS y ESM)

**tsup** se usará como bundler de la librería. Debe estar configurado para generar salida en **CommonJS** y **ESM** (dual package), de modo que consumidores en Node (CJS) y bundlers modernos (ESM) puedan usar el paquete.

```bash
npm install -D tsup
```

Crear `tsup.config.ts` (o configurar en `package.json` bajo `"tsup"`):

```ts
import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'], // o el punto de entrada de la librería
  format: ['cjs', 'esm'],   // exportar CommonJS y ESM
  dts: true,                // generar .d.ts (TypeScript)
  splitting: false,
  sourcemap: true,
  clean: true,
  outDir: 'dist',
  external: ['react', 'react-dom'], // no empaquetar peerDependencies
});
```

En `package.json` definir los campos de exportación para dual package:

```json
{
  "main": "./dist/index.js",
  "module": "./dist/index.mjs",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "import": "./dist/index.mjs",
      "require": "./dist/index.js",
      "types": "./dist/index.d.ts"
    }
  },
  "files": ["dist", "README.md"],
  "scripts": {
    "build": "tsup"
  }
}
```

- **format: ['cjs', 'esm']:** genera `index.js` (CJS) e `index.mjs` (ESM).
- **dts: true:** genera declaraciones TypeScript (`.d.ts`).
- **external:** React y React DOM no se incluyen en el bundle (peerDependencies).
- Ajustar `entry` si la librería tiene múltiples puntos de entrada (ej.: `['src/index.ts', 'src/components.ts']`) y definir `exports` para cada uno.

---

## 5. ESLint (linter)

Organizar el lint con ESLint (y si usas TypeScript, el parser y plugin correspondientes):

```bash
npm install -D eslint
npx eslint --init
```

Elegir: “To check syntax and find problems”, soporte TypeScript y React. Ajustar `.eslintrc.cjs` / `eslint.config.js` según el estilo del proyecto (flat config en ESLint 9+).

Asegurar que el lint cubra:

- Carpetas de código fuente y tests.
- Reglas recomendadas para React y hooks.
- Integración con Prettier (usar `eslint-config-prettier` para desactivar reglas que choquen con Prettier).

---

## 6. Prettier

```bash
npm install -D prettier eslint-config-prettier
```

- Crear `.prettierrc` (o equivalente) con opciones deseadas (semicolons, comillas, tab width, etc.).
- Añadir `.prettierignore` (node_modules, dist, build, etc.).
- En la config de ESLint, extender `eslint-config-prettier` para evitar conflictos.

---

## 7. Vitest (tests unitarios)

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom
```

- Configurar Vitest en `vite.config.ts` (test: { globals, environment: 'jsdom' }) o en `vitest.config.ts`.
- Añadir script en `package.json`: `"test": "vitest"`, `"test:run": "vitest run"`.
- Crear al menos un test de ejemplo (ej.: `src/__tests__/example.test.tsx`) para validar el setup.
- En pre-commit (Husky) ejecutar `npm run test:run` (o el comando que ejecute tests una vez).

---

## 8. Storybook 10 (pruebas visuales)

Requisitos: Node 20.19+ / 22.19+ / 24+, ESM.

```bash
npm create storybook@latest
```

- Elegir React y el bundler del proyecto (Vite recomendado).
- Asegurar que se instale Storybook 10 (versión actual).
- Integrar Tailwind en Storybook (importar el mismo CSS que usa la app o la librería en el preview).
- Añadir script: `"storybook": "storybook dev -p 6006"`, `"build-storybook": "storybook build"`.
- Crear al menos una story de ejemplo para un componente placeholder.

Documentar en README cómo ejecutar Storybook para desarrollo visual.

---

## 9. Husky (pre-commit: lint, Prettier, tests)

Antes de cada commit se debe ejecutar:

1. Lint (ESLint).
2. Formato (Prettier — check o format).
3. Tests unitarios (Vitest run).

```bash
npm install -D husky
npx husky init
```

Crear o editar `.husky/pre-commit`:

```sh
#!/usr/bin/env sh
npm run lint
npm run format:check
npm run test:run
```

(Alternativa: usar `lint-staged` para ejecutar solo sobre archivos staged; en ese caso instalar `lint-staged` y configurarlo en `package.json`, y en pre-commit ejecutar `npx lint-staged` más `npm run test:run`.)

Asegurar que en `package.json` existan:

- `"lint": "eslint ."` (o el comando que aplique).
- `"format:check": "prettier --check ."` (o `"format": "prettier --write ."` y en pre-commit el check).
- `"test:run": "vitest run"`.

---

## 10. Commitizen (commits bien formateados)

Para commits con Conventional Commits:

```bash
npm install -D commitizen cz-conventional-changelog
```

En `package.json`:

```json
"config": {
  "commitizen": {
    "path": "./node_modules/cz-conventional-changelog"
  }
},
"scripts": {
  "commit": "cz"
}
```

Uso: en lugar de `git commit`, ejecutar `npm run commit` y seguir el asistente (tipo, scope, mensaje, etc.).

Opcional: añadir en Husky un hook `commit-msg` con `commitlint` para rechazar commits que no sigan el convenio.

---

## 11. Scripts recomendados en `package.json`

Resumen de scripts a tener definidos:

| Script | Comando sugerido | Uso |
|--------|-------------------|-----|
| `dev` | Servidor de desarrollo (Storybook) | Desarrollo |
| `build` | `tsup` | Build de la librería (CJS + ESM) |
| `lint` | `eslint .` | Lint |
| `lint:fix` | `eslint . --fix` | Lint con auto-fix |
| `format` | `prettier --write .` | Formatear código |
| `format:check` | `prettier --check .` | Comprobar formato (CI/pre-commit) |
| `test` | `vitest` | Tests en modo watch |
| `test:run` | `vitest run` | Tests una sola vez (CI/pre-commit) |
| `storybook` | `storybook dev -p 6006` | Storybook en desarrollo |
| `build-storybook` | `storybook build` | Build de Storybook (CI/docs) |
| `commit` | `cz` | Commit con Commitizen |

---

## Orden sugerido de ejecución

1. npm init y `package.json` (nombre, scope, scripts base).
2. React + React DOM (y tipos).
3. Tailwind CSS (v4) + Vite para Storybook si aplica.
4. tsup (build con format: cjs + esm, exports en package.json).
5. ESLint + Prettier e integración.
6. Vitest y un test de ejemplo.
7. Storybook 10 y una story de ejemplo.
8. Husky + pre-commit (lint, format:check, test:run).
9. Commitizen (y opcionalmente commitlint).

---

## Estado

| Paso | Descripción | Estado |
|------|-------------|--------|
| Step 1 | Configuración del proyecto (este documento) | En curso / Pendiente |

Al completar este step, actualizar la tabla **Construction Steps** y **Estado actual** en `Architecture.md`, y añadir entrada en `devlog.md` e `ia-context.md` si afecta a cómo se ejecuta el proyecto.

---

## Referencias

- [tsup](https://tsup.egoist.dev/) — build con soporte CJS + ESM
- [Tailwind CSS v4](https://tailwindcss.com/docs)
- [Storybook 10 — Install](https://storybook.js.org/docs/get-started/install)
- [Vitest](https://vitest.dev/)
- [Husky](https://typicode.github.io/husky/)
- [Commitizen](https://github.com/commitizen/cz-cli)
- [Conventional Commits](https://www.conventionalcommits.org/)
