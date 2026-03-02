import type { Meta, StoryObj } from "@storybook/react";
import {
  TailwindImporterRoot,
  TailwindMappingTable,
  TailwindMappingRow,
  TailwindMappingSuggest,
  TailwindImportAction,
  useImporterTheme,
} from "@cristianm/react-import-sheet-ui-tailwind";
import { ROUNDED_CLASSES } from "@cristianm/react-import-sheet-ui-tailwind/shared";
import { layout } from "../_helpers/layout";
import { MappingPhaseGate } from "../_helpers/PhaseGate";

function ImportButton() {
  const theme = useImporterTheme();
  const primaryClasses =
    theme.colors?.primary ?? "bg-blue-600 text-white hover:bg-blue-700";
  const rounded = ROUNDED_CLASSES[theme.rounded ?? "lg"];

  return (
    <TailwindImportAction>
      {(state) => (
        <button
          type="button"
          disabled={state.disabled}
          onClick={state.runImport}
          aria-label="Run import"
          className={`px-4 py-2 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${primaryClasses} ${rounded}`}
        >
          Import
        </button>
      )}
    </TailwindImportAction>
  );
}

const meta: Meta<typeof TailwindImportAction> = {
  component: TailwindImportAction,
  title: "Tailwind/TailwindImportAction",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Wrapper for the import action button. Use the render prop to render a button with disabled and runImport. Must be in mapping phase. Import from main package or '@cristianm/react-import-sheet-ui-tailwind/components'.",
      },
    },
  },
  decorators: [
    (Story) => (
      <TailwindImporterRoot layout={layout} engine="auto">
        <MappingPhaseGate>
          <div className="space-y-4">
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
                          {(s) =>
                            s.suggestedFieldId != null ? (
                              <span>
                                {s.suggestedFieldLabel} ({s.matchScore}%)
                              </span>
                            ) : null
                          }
                        </TailwindMappingSuggest>
                        <select
                          value={rowState.value ?? ""}
                          onChange={(e) => rowState.onChange(e.target.value)}
                          aria-label={`Map ${rowState.headerOriginal}`}
                          className="min-w-[140px] px-3 py-2 border border-gray-300 rounded-lg bg-white"
                        >
                          <option value="">—</option>
                          {rowState.options.map((opt) => (
                            <option
                              key={opt.id}
                              value={opt.id}
                              disabled={opt.disabled}
                            >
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
            <Story />
          </div>
        </MappingPhaseGate>
      </TailwindImporterRoot>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof TailwindImportAction>;

export const Default: Story = {
  render: () => <ImportButton />,
};
