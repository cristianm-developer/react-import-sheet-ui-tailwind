# IA Context — react-import-sheet-ui-tailwind

Resumen compilado para que la IA pueda **implementar** o **usar** este repositorio. Solo lo imprescindible: API, contratos, estado, acciones por hook.

**Actualizar** cuando cambie: hooks públicos, tipos públicos, pipeline en core, o cualquier superficie expuesta.

---

## Cómo ejecutar / configurar el proyecto

- **Documentación de pasos:** `.cursor/docs/construction-steps/`. Step 1: [step-01-configuracion-proyecto.md](.cursor/docs/construction-steps/step-01-configuracion-proyecto.md) — configuración del proyecto. Step 2: [step-02-wrapper-tailwind-orquestador.md](.cursor/docs/construction-steps/step-02-wrapper-tailwind-orquestador.md) — wrapper Tailwind sobre react-import-sheet-ui-raw (src/components, src/hooks, src/shared), clases propias, **estilos por parámetro** (rounded, theme: primary/secondary/tertiary, red/green/warning), orquestador propio o pre-diseñado. Seguir el checklist de cada step.
- **Estado:** Step 1 ejecutado (incl. **Storybook 10.2.14** integrado). **@cristianm/react-import-sheet-ui-raw** integrado como dependencia del proyecto (esta lib es wrapper sobre la Raw). Pendiente: Step 2 (implementación del wrapper y orquestador). Scripts: build, lint, lint:fix, format, format:check, test, test:run, commit, prepare (husky), storybook, build-storybook.
- **Dependencia base:** Para API, componentes y hooks de la capa UI, importar desde `@cristianm/react-import-sheet-ui-raw`; consultar ai-context y Architecture de ese repo (regla `.cursor/rules/implementation-reference-repos.mdc`).
- **Tests unitarios:** Skill `vitest-unit-tests` (`.cursor/skills/vitest-unit-tests/`); subagente `vitest-feature-tests` (`.cursor/agents/vitest-feature-tests.md`). **Ubicación:** cada test va **junto al archivo** que testea (`*.test.ts`/`*.test.tsx` en la misma carpeta); no usar `__tests__/`. Regla: `.cursor/rules/tests-alongside-files.mdc`.
- **Commit:** Skill `commit-with-commitizen` (`.cursor/skills/commit-with-commitizen/`). Cuando el usuario pida hacer commit ("commit", "comita eso", etc.), aplicar la skill: `git add -A` y luego `npm run commit` (Commitizen); si no hay terminal interactiva, usar fallback con mensaje convencional (ver reference.md del skill).

---

## Stories (Storybook 10.2.14)

- **Versión:** Storybook 10.2.14; framework @storybook/react-vite. Configuración en `.storybook/main.ts` y `.storybook/preview.ts`.
- **Scripts:** `npm run storybook` (desarrollo), `npm run build-storybook` (build estático).
- **Ubicación:** carpeta `stories/` en la **raíz** del repo (no en `src/`).
- **Por componente:** `stories/<ComponentName>/<ComponentName>.stories.tsx` (CSF3), opcional `stories/<ComponentName>/<ComponentName>.mdx`.
- **Skill:** `.cursor/skills/component-story-with-docs/` — al crear un componente, generar story con variantes (props), implementación final y documentación; ver SKILL.md y reference.md para template.

---

## API surface

(Por definir: exports públicos, punto de entrada.)

- **TailwindImporterWorkflow (orquestador):** acepta opcionalmente `rounded` (`'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'`) y `theme` (objeto con colores: `primary`, `secondary`, `tertiary`, `red`, `green`, `warning`); propaga a todos los hijos. Acepta también `className`, `style` y slots (renderIdle, renderMapping, etc.).
- **Componentes Tailwind:** pueden recibir theme/rounded por contexto (del workflow) o por prop; siempre aceptan `className`/`style` para overrides. Fusión: clases por defecto + theme/rounded + className del usuario (p. ej. con `cn()`).

---

## Contratos de datos

(Tipos/interfaces públicos consumidos por la librería.)

---

## Hooks (si aplica)

Por hook: nombre, retorno, parámetros, contrato DOM, ejemplo mínimo.

---

## Pipeline / flujo

(Orden de transformaciones en el core: ej. Parser → Convert → Sanitizer → Validator → Transform.)

---

## Advertencias y superficie de tipos

(Seguridad, límites conocidos, qué no se exporta.)
