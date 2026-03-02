import type { Meta, StoryObj } from "@storybook/react";
import {
  TailwindImporterRoot,
  TailwindFilePicker,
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

const meta: Meta<typeof TailwindFilePicker> = {
  component: TailwindFilePicker,
  title: "Tailwind/TailwindFilePicker",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Styled file picker for sheet/Excel/CSV upload. Must be used inside TailwindImporterRoot or RawImporterRoot with layout. Uses render prop to customize content.",
      },
    },
  },
  argTypes: {
    children: {
      description: "Render prop: (state) => ReactNode",
      control: false,
    },
  },
  decorators: [
    (Story) => (
      <TailwindImporterRoot layout={layout} engine="auto">
        <Story />
      </TailwindImporterRoot>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof TailwindFilePicker>;

export const Default: Story = {
  render: () => (
    <TailwindFilePicker>
      {(state) => (
        <span className="text-gray-600">
          {state.isDragging ? "Drop file here" : "Click or drop file here"}
        </span>
      )}
    </TailwindFilePicker>
  ),
};

export const WithCustomContent: Story = {
  render: () => (
    <TailwindFilePicker>
      {(state) => (
        <div className="space-y-2">
          <p className="font-medium text-gray-900">
            {state.isDragging ? "Release to upload" : "Upload your spreadsheet"}
          </p>
          <p className="text-sm text-gray-500">Supports CSV, XLS, XLSX</p>
        </div>
      )}
    </TailwindFilePicker>
  ),
  parameters: {
    docs: {
      description: {
        story: "Custom content via render prop.",
      },
    },
  },
};
