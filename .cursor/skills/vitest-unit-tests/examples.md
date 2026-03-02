# Ejemplos — Vitest unit tests

Ejemplos concretos de tests para funciones, hooks y componentes.

## Función pura con varias variantes

```ts
// parseHeaderRow.ts
export function parseHeaderRow(row: string[]): Record<string, number> {
  const map: Record<string, number> = {};
  row.forEach((cell, i) => { if (cell) map[cell] = i; });
  return map;
}
```

```ts
// parseHeaderRow.test.ts
import { describe, it, expect } from 'vitest';
import { parseHeaderRow } from './parseHeaderRow';

describe('parseHeaderRow', () => {
  it('returns index map for non-empty cells', () => {
    expect(parseHeaderRow(['A', 'B', 'C'])).toEqual({ A: 0, B: 1, C: 2 });
  });
  it('skips empty cells', () => {
    expect(parseHeaderRow(['A', '', 'C'])).toEqual({ A: 0, C: 2 });
  });
  it('returns empty object for empty row', () => {
    expect(parseHeaderRow([])).toEqual({});
  });
});
```

## Hook con opciones y estado

```ts
// useField.ts
export function useField(initial = '', options?: { validate?: (v: string) => string | null }) {
  const [value, setValue] = useState(initial);
  const error = options?.validate?.(value) ?? null;
  return { value, setValue, error };
}
```

```ts
// useField.test.ts
import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useField } from './useField';

describe('useField', () => {
  it('returns initial value and no error by default', () => {
    const { result } = renderHook(() => useField('hello'));
    expect(result.current.value).toBe('hello');
    expect(result.current.error).toBeNull();
  });
  it('updates value when setValue is called', () => {
    const { result } = renderHook(() => useField(''));
    act(() => result.current.setValue('new'));
    expect(result.current.value).toBe('new');
  });
  it('returns validation error when validate fails', () => {
    const validate = (v: string) => (v.length < 2 ? 'Too short' : null);
    const { result } = renderHook(() => useField('x', { validate }));
    expect(result.current.error).toBe('Too short');
  });
});
```

## Componente con callback y variante

```tsx
// SubmitButton.tsx
export function SubmitButton({ onSubmit, disabled }: { onSubmit: () => void; disabled?: boolean }) {
  return (
    <button type="button" onClick={onSubmit} disabled={disabled}>
      Submit
    </button>
  );
}
```

```tsx
// SubmitButton.test.tsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SubmitButton } from './SubmitButton';

describe('SubmitButton', () => {
  it('calls onSubmit when clicked', async () => {
    const onSubmit = vi.fn();
    render(<SubmitButton onSubmit={onSubmit} />);
    await userEvent.click(screen.getByRole('button', { name: /submit/i }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });
  it('does not call onSubmit when disabled', async () => {
    const onSubmit = vi.fn();
    render(<SubmitButton onSubmit={onSubmit} disabled />);
    await userEvent.click(screen.getByRole('button'));
    expect(onSubmit).not.toHaveBeenCalled();
  });
});
```

Cuando apliques la skill, sigue estos patrones y adapta nombres y casos al módulo que estés testeando.
