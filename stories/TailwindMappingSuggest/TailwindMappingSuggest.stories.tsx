import type { Meta, StoryObj } from "@storybook/react";
import {
  TailwindImporterRoot,
  TailwindMappingTable,
  TailwindMappingRow,
  TailwindMappingSuggest,
} from "@cristianm/react-import-sheet-ui-tailwind";
import { layout } from "../_helpers/layout";
import { MappingPhaseGate } from "../_helpers/PhaseGate";

const meta: Meta<typeof TailwindMappingSuggest> = {
  component: TailwindMappingSuggest,
  title: "Tailwind/TailwindMappingSuggest",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Badge showing fuzzy match suggestion (e.g. 'Email (90%)'). Use inside TailwindMappingRow when fuzzyMatch is enabled. Import from main package or '@cristianm/react-import-sheet-ui-tailwind/components'.",
      },
    },
  },
  decorators: [
    (Story) => (
      <TailwindImporterRoot layout={layout} engine="auto" fuzzyMatch>
        <MappingPhaseGate>
          <Story />
        </MappingPhaseGate>
      </TailwindImporterRoot>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof TailwindMappingSuggest>;

export const Default: Story = {
  render: () => (
    <TailwindMappingTable>
      {(state) =>
        state.rows.map((rowContext) => (
          <TailwindMappingRow
            key={rowContext.columnIndex}
            rowContext={rowContext}
          >
            {(rowState) => (
              <>
                <span className="flex-1 min-w-0 truncate font-medium text-gray-900">
                  {rowState.headerOriginal}
                </span>
                <TailwindMappingSuggest
                  columnContext={{
                    fileHeader: rowContext.headerOriginal,
                    columnIndex: rowContext.columnIndex,
                  }}
                >
                  {(suggestState) =>
                    suggestState.suggestedFieldId != null ? (
                      <span>
                        {suggestState.suggestedFieldLabel} (
                        {suggestState.matchScore}%)
                      </span>
                    ) : (
                      <span className="text-gray-400">—</span>
                    )
                  }
                </TailwindMappingSuggest>
                <select
                  value={rowState.value ?? ""}
                  onChange={(e) => rowState.onChange(e.target.value)}
                  aria-label={`Map ${rowState.headerOriginal}`}
                  className="min-w-[140px] px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">—</option>
                  {rowState.options.map((opt) => (
                    <option key={opt.id} value={opt.id} disabled={opt.disabled}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </>
            )}
          </TailwindMappingRow>
        ))
      }
    </TailwindMappingTable>
  ),
};
