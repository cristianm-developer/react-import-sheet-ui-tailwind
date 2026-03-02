# Referencia: template de story y documentación

## Template CSF3 (TypeScript/React)

Usar para `stories/<ComponentName>/<ComponentName>.stories.tsx`:

```tsx
import type { Meta, StoryObj } from '@storybook/react';
import { ComponentName } from '../src/components/ComponentName'; // ajustar ruta según estructura del repo

const meta: Meta<typeof ComponentName> = {
  component: ComponentName,
  title: 'Components/ComponentName',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Breve descripción del componente y cuándo usarlo.',
      },
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'ghost'],
      description: 'Estilo visual del componente.',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Tamaño.',
    },
    disabled: {
      control: 'boolean',
      description: 'Deshabilita la interacción.',
    },
    // Añadir el resto de props que definan variantes
  },
};

export default meta;

type Story = StoryObj<typeof ComponentName>;

export const Default: Story = {
  args: {
    children: 'Label',
    variant: 'primary',
    size: 'md',
    disabled: false,
  },
};

export const Secondary: Story = {
  args: {
    ...Default.args,
    variant: 'secondary',
  },
};

export const Small: Story = {
  args: {
    ...Default.args,
    size: 'sm',
  },
};

export const Disabled: Story = {
  args: {
    ...Default.args,
    disabled: true,
  },
};
```

- Ajustar `ComponentName`, `title`, `argTypes` y `args` al componente real.
- Añadir una exportación `Story` por cada variante que se quiera mostrar como story nombrada; el resto puede probarse con controls en Default.

## Documentación en MDX (opcional)

Para `stories/<ComponentName>/<ComponentName>.mdx` cuando se quiera documentación más rica:

```mdx
import { Meta, StoryObj } from '@storybook/blocks';
import * as ButtonStories from './Button.stories';

<Meta of={ButtonStories} />

# Button

Descripción del componente: uso, variantes y criterios de accesibilidad.

## Ejemplos

<Story of={ButtonStories.Default} />
<Story of={ButtonStories.Secondary} />
```

Solo crear el MDX si hace falta más que la descripción en el story (ej. guías de uso, a11y, dependencias Tailwind).

## Reglas rápidas

- **Ruta del componente:** usar la ruta que resuelva el alias de Storybook (ej. `../src/...` o alias `@/components/...` según `.storybook/main.ts`).
- **Variantes:** cada valor significativo de props (variant, size, state) debe verse en alguna story o ser editable con controls.
- **Default.args:** debe ser un uso realista y completo; las demás stories pueden reutilizar con spread y override.
- **Descripción:** siempre rellenar `parameters.docs.description.component` en el meta del story.
