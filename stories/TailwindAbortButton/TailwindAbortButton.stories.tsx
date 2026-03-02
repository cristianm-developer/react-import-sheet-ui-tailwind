import type { Meta, StoryObj } from "@storybook/react";
import {
  TailwindImporterRoot,
  TailwindProgressDisplay,
  TailwindStatusIndicator,
  TailwindAbortButton,
} from "@cristianm/react-import-sheet-ui-tailwind";
import { layout } from "../_helpers/layout";
import { ProcessPhaseGate } from "../_helpers/PhaseGate";

const meta: Meta<typeof TailwindAbortButton> = {
  component: TailwindAbortButton,
  title: "Tailwind/TailwindAbortButton",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Button to cancel the import. Disabled when not in process phase. Shown during process. Import from main package or '@cristianm/react-import-sheet-ui-tailwind/components'.",
      },
    },
  },
  argTypes: {
    children: {
      description: "Button label",
      control: "text",
    },
    "aria-label": {
      description: "Accessible label",
      control: "text",
    },
  },
  decorators: [
    (Story) => (
      <TailwindImporterRoot layout={layout} engine="auto">
        <ProcessPhaseGate>
          <div className="space-y-4">
            <TailwindProgressDisplay>
              {(state) => {
                const percent = state.progressRef?.current?.globalPercent ?? 0;
                return (
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600 transition-all duration-300"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                );
              }}
            </TailwindProgressDisplay>
            <TailwindStatusIndicator>
              {(state) => (
                <span className="text-sm text-gray-600">{state.status}</span>
              )}
            </TailwindStatusIndicator>
            <Story />
          </div>
        </ProcessPhaseGate>
      </TailwindImporterRoot>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof TailwindAbortButton>;

export const Default: Story = {
  args: {
    children: "Cancel",
    "aria-label": "Cancel import",
  },
};

export const CustomLabel: Story = {
  args: {
    children: "Stop import",
    "aria-label": "Stop import process",
  },
};
