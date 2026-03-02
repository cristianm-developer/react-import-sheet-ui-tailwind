import type { Meta, StoryObj } from "@storybook/react";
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
    age: { name: "Age", valueType: "number" },
  },
} as const;

const meta: Meta<typeof TailwindImporterRoot> = {
  component: TailwindImporterRoot,
  title: "Tailwind/TailwindImporterRoot",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Minimal wrapper that provides ImporterProvider, LayoutProvider, and RootConfigProvider. Wraps RawImporterRoot with ImporterThemeProvider for theme propagation. Required parent for TailwindFilePicker and TailwindImporterWorkflow.",
      },
    },
  },
  argTypes: {
    layout: {
      description: "Sheet layout definition (fields, name, version)",
      control: false,
    },
    theme: {
      description: "Theme (rounded, colors) propagated to Tailwind children",
      control: false,
    },
  },
};

export default meta;

type Story = StoryObj<typeof TailwindImporterRoot>;

export const Default: Story = {
  args: {
    layout,
    engine: "auto",
  },
  render: (args) => (
    <TailwindImporterRoot {...args}>
      <TailwindImporterWorkflow />
    </TailwindImporterRoot>
  ),
};

export const WithTheme: Story = {
  args: {
    layout,
    engine: "auto",
    theme: {
      rounded: "xl",
      colors: {
        primary: "bg-violet-600 text-white hover:bg-violet-700",
      },
    },
  },
  render: (args) => (
    <TailwindImporterRoot {...args}>
      <TailwindImporterWorkflow />
    </TailwindImporterRoot>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Root with custom theme (rounded xl, violet primary) passed to workflow.",
      },
    },
  },
};
