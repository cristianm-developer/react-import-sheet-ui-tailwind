# History

Decisiones técnicas e implementación (ADRs). Formato por entrada: título, fecha, estado, contexto, decisión, consecuencias.

---

## Entradas

*(Añadir una entrada por cambio lógico: qué cambió, por qué, archivos afectados.)*

---

### ADR: Stack Step 01 — ESLint 9 flat config, tsup, Vitest, Storybook, Husky, Commitizen

- **Fecha:** 2025-03-02
- **Estado:** Aceptado
- **Contexto:** Step 01 requiere linter, formateador, tests, build, docs y pre-commit coherentes.
- **Decisión:** ESLint 9 con flat config (eslint.config.js) y typescript-eslint; Prettier con eslint-config-prettier; tsup para build dual CJS/ESM; Vitest con @vitejs/plugin-react y jsdom; Storybook React-Vite con stories en root; Husky pre-commit ejecutando lint-staged y `npm run test:run`; Commitizen + commitlint (Conventional Commits).
- **Consecuencias:** Un solo pre-commit garantiza formato, lint y tests; commits estandarizados; build listo para publicación.

---

### ADR: Documentación de contexto con ia-context-sync

- **Fecha:** 2025-03-02
- **Estado:** Aceptado
- **Contexto:** El repo debe mantener documentación de contexto para que la IA y el equipo puedan continuar sin pérdida de contexto.
- **Decisión:** Usar el skill ia-context-sync y crear los cuatro archivos obligatorios (Architecture.md, devlog.md, history.md, ia-context.md) en la raíz.
- **Consecuencias:** Se crean las plantillas iniciales; al final de cada tarea hay que ejecutar la fase de documentación (actualizar estos archivos según las anclas y la Golden Rule).
