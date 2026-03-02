import type { Meta, StoryObj } from "@storybook/react";
import {
  TailwindImporterRoot,
  TailwindProgressDisplay,
  TailwindStatusIndicator,
  TailwindAbortButton,
} from "@cristianm/react-import-sheet-ui-tailwind";
import { layout } from "../_helpers/layout";
import { ProcessPhaseGate } from "../_helpers/PhaseGate";

const meta: Meta<typeof TailwindProgressDisplay> = {
  component: TailwindProgressDisplay,
  title: "Tailwind/TailwindProgressDisplay",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Styled progress bar container. Use the render prop with progressRef to read progress and render a bar. Shown during process phase. Import from main package or '@cristianm/react-import-sheet-ui-tailwind/components'.",
      },
    },
  },
  decorators: [
    (Story) => (
      <TailwindImporterRoot layout={layout} engine="auto">
        <ProcessPhaseGate>
          <Story />
        </ProcessPhaseGate>
      </TailwindImporterRoot>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof TailwindProgressDisplay>;

export const Default: Story = {
  render: () => (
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
      <TailwindAbortButton />
    </div>
  ),
};
