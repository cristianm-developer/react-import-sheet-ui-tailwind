import type { Meta, StoryObj } from "@storybook/react";
import {
  TailwindImporterRoot,
  TailwindImporterWorkflow,
} from "@cristianm/react-import-sheet-ui-tailwind";
import { LoadSampleButton } from "../_helpers/LoadSampleButton";
import { layout } from "../_helpers/layout";

function ScenarioButtons() {
  return (
    <div className="flex flex-wrap gap-2">
      <LoadSampleButton sampleId="needs-mapping">
        Needs mapping
      </LoadSampleButton>
      <LoadSampleButton sampleId="extra-columns">
        Extra columns
      </LoadSampleButton>
      <LoadSampleButton sampleId="missing-columns">
        Missing columns
      </LoadSampleButton>
      <LoadSampleButton sampleId="invalid-data">Invalid data</LoadSampleButton>
      <LoadSampleButton sampleId="valid-data">Valid data</LoadSampleButton>
      <LoadSampleButton sampleId="many-rows">Many rows</LoadSampleButton>
      <LoadSampleButton sampleId="empty-data">Empty data</LoadSampleButton>
    </div>
  );
}

const meta: Meta<typeof TailwindImporterWorkflow> = {
  component: TailwindImporterWorkflow,
  title: "Tailwind/TailwindImporterWorkflow",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Main orchestrator for the sheet import flow. Renders the full workflow: idle (file picker) → mapping → process → result. Accepts theme (rounded, colors) and optional render slots for each phase.",
      },
    },
  },
  argTypes: {
    theme: {
      description:
        "Theme (rounded, colors) propagated to all Tailwind children",
      control: false,
    },
    cellErrorPlacement: {
      control: "select",
      options: ["inline", "below", "none"],
      description: "Where to show validation error per cell in the result grid",
    },
  },
  decorators: [
    (Story) => (
      <TailwindImporterRoot layout={layout} engine="auto">
        <div className="space-y-4">
          <ScenarioButtons />
          <Story />
        </div>
      </TailwindImporterRoot>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof TailwindImporterWorkflow>;

export const Default: Story = {
  args: {
    cellErrorPlacement: "inline",
  },
};

export const RoundedNone: Story = {
  args: {
    theme: { rounded: "none" },
    cellErrorPlacement: "inline",
  },
};

export const RoundedSm: Story = {
  args: {
    theme: { rounded: "sm" },
    cellErrorPlacement: "inline",
  },
};

export const RoundedMd: Story = {
  args: {
    theme: { rounded: "md" },
    cellErrorPlacement: "inline",
  },
};

export const RoundedLg: Story = {
  args: {
    theme: { rounded: "lg" },
    cellErrorPlacement: "inline",
  },
};

export const RoundedXl: Story = {
  args: {
    theme: { rounded: "xl" },
    cellErrorPlacement: "inline",
  },
};

export const RoundedFull: Story = {
  args: {
    theme: { rounded: "full" },
    cellErrorPlacement: "inline",
  },
};

export const ThemeCustomPrimary: Story = {
  args: {
    theme: {
      rounded: "lg",
      colors: {
        primary: "bg-emerald-600 text-white hover:bg-emerald-700",
      },
    },
    cellErrorPlacement: "inline",
  },
  parameters: {
    docs: {
      description: {
        story: "Custom primary color (emerald) for buttons and accents.",
      },
    },
  },
};
