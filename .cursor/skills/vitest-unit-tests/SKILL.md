---
name: vitest-unit-tests
description: Creates and maintains Vitest unit tests for component and hook functions and their variants. Use when implementing, editing, or correcting features that need test coverage, or when the user asks for unit tests with Vitest.
---

# Vitest unit tests

Escribe y actualiza tests unitarios con Vitest para funciones expuestas por componentes y hooks, incluyendo sus variantes (props, opciones, casos borde).

## Cuándo aplicar

- Al implementar un nuevo componente o hook que exporta funciones o comportamientos testeables.
- Al editar o corregir una feature y se requiera cobertura o actualización de tests.
- Cuando el usuario pida "tests unitarios", "vitest", "testear el componente/hook" o "cobertura".

## Estructura de tests

- **Un `describe` por módulo o por función** que se testea.
- **Un `it` (o `test`) por comportamiento o variante**: caso feliz, variantes de props/opciones, errores, borde.
- **Nomenclatura y ubicación:** `*.test.ts` o `*.test.tsx` **en la misma carpeta** que el archivo que testean (ej. `Button.test.tsx` junto a `Button.tsx`). No usar carpeta `__tests__`. Regla del proyecto: `.cursor/rules/tests-alongside-files.mdc`.
- **Imports:** `import { describe, it, expect, vi } from 'vitest'`. Para React: `@testing-library/react`, `@testing-library/jest-dom` si está configurado.

## Qué testear

| Objetivo | Cómo |
|----------|------|
| **Funciones puras** (utils, helpers) | Llamar la función con entradas; `expect(resultado).toBe(...)` o `toEqual(...)`. |
| **Valor de retorno de hooks** | `renderHook` de `@testing-library/react`; comprobar estado, handlers y valores devueltos. |
| **Variantes de props/opciones** | Un `it` por variante relevante (ej. "when optional is provided", "when disabled"). |
| **Comportamiento de componentes** | Render con props; `screen.getByRole` / `getByText`; disparar eventos; comprobar resultado o callbacks. |
| **Callbacks y eventos** | `vi.fn()` para mocks; render o renderHook; disparar acción; `expect(mock).toHaveBeenCalledWith(...)`. |

## Patrón por tipo

**Función pura:**

```ts
import { describe, it, expect } from 'vitest';
import { myHelper } from './myHelper';

describe('myHelper', () => {
  it('returns expected value for normal input', () => {
    expect(myHelper('a')).toBe('expected');
  });
  it('handles edge case', () => {
    expect(myHelper('')).toBe('');
  });
});
```

**Hook (variantes):**

```ts
import { describe, it, expect } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useMyHook } from './useMyHook';

describe('useMyHook', () => {
  it('returns initial state', () => {
    const { result } = renderHook(() => useMyHook());
    expect(result.current.value).toBe(initial);
  });
  it('updates when option is provided', () => {
    const { result } = renderHook(() => useMyHook({ option: true }));
    expect(result.current.value).toBe(updated);
  });
});
```

**Componente (variantes de props):**

```tsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MyComponent } from './MyComponent';

describe('MyComponent', () => {
  it('renders default content', () => {
    render(<MyComponent />);
    expect(screen.getByText(/expected/)).toBeInTheDocument();
  });
  it('calls onAction when variant is provided', async () => {
    const onAction = vi.fn();
    render(<MyComponent onAction={onAction} variant="submit" />);
    await userEvent.click(screen.getByRole('button'));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
```

## Reglas breves

- No testear detalles de implementación; testear contrato y comportamientos observables.
- Un test debe ser independiente (sin orden entre tests).
- Usar mocks (`vi.fn()`, `vi.mock`) solo cuando sea necesario (I/O, módulos externos).
- Mantener tests legibles: Arrange / Act / Assert; nombres de `it` descriptivos.

## Referencia del proyecto

- Configuración de Vitest: `vitest.config.ts` o sección `test` en `vite.config.ts` (globals, environment: jsdom).
- Scripts: `test` (watch), `test:run` (una ejecución). En pre-commit se usa `test:run`.
- Testing Library: `@testing-library/react`, `@testing-library/jest-dom` (extender expect si está configurado en setup).

## Integración con el flujo de features

El subagente **vitest-feature-tests** (`.cursor/agents/vitest-feature-tests.md`) aplica esta lógica de forma separada durante la implementación, edición o corrección de features: crea o actualiza los tests y ejecuta la suite para mantener cobertura al día.
