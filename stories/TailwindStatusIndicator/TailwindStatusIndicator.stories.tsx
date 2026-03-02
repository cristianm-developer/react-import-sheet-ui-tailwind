import type { Meta, StoryObj } from "@storybook/react";
import {
  TailwindImporterRoot,
  TailwindProgressDisplay,
  TailwindStatusIndicator,
  TailwindAbortButton,
} from "@cristianm/react-import-sheet-ui-tailwind";
import { layout } from "../_helpers/layout";
import { ProcessPhaseGate } from "../_helpers/PhaseGate";

const meta: Meta<typeof TailwindStatusIndicator> = {
  component: TailwindStatusIndicator,
  title: "Tailwind/TailwindStatusIndicator",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Shows current import status (loading, parsing, validating, etc.). Use during process phase. Import from main package or '@cristianm/react-import-sheet-ui-tailwind/components'.",
      },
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
            <Story />
            <TailwindAbortButton />
          </div>
        </ProcessPhaseGate>
      </TailwindImporterRoot>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof TailwindStatusIndicator>;

export const Default: Story = {
  render: () => (
    <TailwindStatusIndicator>
      {(state) => (
        <span className="text-sm text-gray-600">
          Status: {state.status}
          {state.errorDetail
            ? ` — ${state.errorDetail.message ?? state.errorDetail.code}`
            : ""}
        </span>
      )}
    </TailwindStatusIndicator>
  ),
};
