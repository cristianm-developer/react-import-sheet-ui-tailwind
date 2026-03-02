---
name: component-story-with-docs
description: Creates a Storybook story for each React component with all prop variants, final-implementation usage, and associated documentation. Use when a new component is created, when the user asks for a story for a component, or when adding Storybook stories with docs.
---

# Story por componente con variantes y documentación

Genera el story de Storybook para cada componente creado: implementación tal cual en uso final, propiedades para variantes y documentación asociada. Todo se coloca en la carpeta **stories** en la raíz del proyecto.

## Cuándo aplicar

- Se acaba de crear un componente React y hay que añadir su story.
- El usuario pide "crea el story de X" o "añade stories para el componente X".
- Se quiere documentar visualmente un componente con todas sus variantes.

## Ubicación

- **Raíz de stories:** carpeta `stories/` en la raíz del repo (no dentro de `src/`).
- **Un folder por componente:** `stories/<NombreComponente>/`.
- **Dentro del folder:** el story y, opcionalmente, la documentación.

Estructura:

```
stories/
  <ComponentName>/
    <ComponentName>.stories.tsx   # Story CSF3 con variantes
    <ComponentName>.mdx          # (opcional) Documentación enriquecida
```

Ejemplo: `stories/Button/Button.stories.tsx`, `stories/Button/Button.mdx`.

## Pasos

1. **Identificar el componente:** ruta del componente (ej. `src/components/Button.tsx`), props exportadas y variantes (size, variant, disabled, etc.).
2. **Crear el folder en stories:** `stories/<ComponentName>/`.
3. **Escribir el story (CSF3):**
   - Importar el componente desde la ruta pública de la librería (o path relativo que resuelva Storybook).
   - Definir `meta`: `component`, `title` (ej. `"Components/Button"`), `tags: ['autodocs']`, `parameters.docs.description.component`.
   - Definir `argTypes` para todas las props que definan variantes (control type, options si es enum).
   - Definir una story **Default** con `args` que representen el uso típico.
   - Añadir una story por **variante relevante** (ej. Primary, Secondary, Disabled, Sizes) usando los mismos `args` que vería la implementación final.
4. **Documentación asociada:**
   - En el propio story: `parameters.docs.description.component` con 1–2 frases del propósito del componente.
   - Si hace falta más: crear `stories/<ComponentName>/<ComponentName>.mdx` con descripción, ejemplos de uso y notas de accesibilidad o dependencias (Tailwind, etc.).

## Contrato del story

- **Fiel a la implementación:** los `args` y ejemplos deben ser los mismos que en el uso real (mismas props, mismos valores posibles).
- **Variantes explícitas:** cada variante (variant, size, state) debe tener al menos una story o estar cubierta por controls en la Default.
- **Autodocs:** usar `tags: ['autodocs']` para que Storybook genere la tabla de props a partir del componente.
- **Controls:** asegurar que las props editables tengan `argTypes` adecuados (select para enums, boolean para flags).

## Template del story (CSF3)

Ver [reference.md](reference.md) para el template completo y un ejemplo con variantes.

## Resumen

| Qué | Dónde |
|-----|--------|
| Stories | `stories/<ComponentName>/<ComponentName>.stories.tsx` |
| Docs opcionales | `stories/<ComponentName>/<ComponentName>.mdx` |
| Variantes | Una story por variante o controls en Default |
| Documentación mínima | `parameters.docs.description.component` en meta |
