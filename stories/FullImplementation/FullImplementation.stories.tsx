import { useState, useCallback } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import type { ImporterProgressDetail } from "@cristianm/react-import-sheet-headless";
import { RawErrorBoundary } from "@cristianm/react-import-sheet-ui-raw";
import {
  TailwindImporterRoot,
  TailwindImporterWorkflow,
  useStatusView,
  useRawProgress,
  useRawStatus,
} from "@cristianm/react-import-sheet-ui-tailwind";
import type { CellErrorPlacement } from "@cristianm/react-import-sheet-ui-tailwind";
import type { RootConfigStages } from "@cristianm/react-import-sheet-ui-raw";
import { layout } from "../_helpers/layout";
import { CSV_SAMPLES, type SampleId } from "../_fixtures/samples";

/** Download example CSV as file */
function downloadExampleCsv(content: string, filename: string) {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function toShowErrorWhen(v: number | undefined): number | undefined {
  return typeof v === "number" && Number.isFinite(v) ? v : undefined;
}

/** Panel showing current phase and progress (visible inside TailwindImporterRoot) */
function FullImplementationPhaseProgress() {
  const { view, mappingErrorDetail } = useStatusView();
  const { status } = useRawStatus();
  const [progress, setProgress] = useState<ImporterProgressDetail | null>(null);
  const onProgress = useCallback(
    (detail: ImporterProgressDetail) => setProgress(detail),
    []
  );
  useRawProgress({ onProgress });
  const displayProgress = view === "process" ? progress : null;

  const percent = displayProgress?.globalPercent ?? 0;
  const phase =
    (displayProgress as { phase?: string } | undefined)?.phase ?? status;
  const currentRow = (displayProgress as { currentRow?: number } | undefined)
    ?.currentRow;
  const totalRows = (displayProgress as { totalRows?: number } | undefined)
    ?.totalRows;

  const viewLabels: Record<string, string> = {
    idle: "IDLE — Select file",
    mapping: "MAPPING — Map columns",
    process: "PROCESSING — Importing",
    result: "RESULT — Review data",
    error: "ERROR — Retry",
  };
  const viewLabel = viewLabels[view] ?? view;

  return (
    <div
      data-ris-ui="full-impl-phase-progress"
      className="mb-3 rounded-md border border-gray-200 bg-gray-100 p-3 text-[0.8125rem]"
    >
      <div className="mb-1 font-semibold">
        Phase: <span data-phase={view}>{viewLabel}</span>
        {mappingErrorDetail != null && (
          <span className="ml-2 text-red-600">
            ({mappingErrorDetail.code}: {mappingErrorDetail.mismatchCount} &gt;{" "}
            {mappingErrorDetail.maxAllowed})
          </span>
        )}
      </div>
      {view === "process" && (
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <div className="h-2 flex-1 overflow-hidden rounded bg-gray-200">
              <div
                data-progress-bar
                className="h-full rounded bg-blue-600 transition-[width] duration-150"
                style={{ width: `${Math.min(100, Math.max(0, percent))}%` }}
              />
            </div>
            <span data-progress-percent className="min-w-[3rem] text-right">
              {Math.round(percent)}%
            </span>
          </div>
          <div className="text-gray-600">
            Status: <span data-status>{String(phase)}</span>
            {totalRows != null && (
              <span className="ml-2">
                row {currentRow ?? "?"} / {totalRows}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export interface FullImplementationRootArgs {
  fuzzyMatch: boolean;
  editingEnabled: boolean;
  stageMapping: boolean;
  stageProcess: boolean;
  stageResult: boolean;
  autoApplyMappingWhenMismatchesAtMost: number | "never";
  showErrorWhenMismatchesAbove: number | undefined;
  cellErrorPlacement: CellErrorPlacement;
  onSubmit: () => void;
}

function FullImplementationDemo(args: FullImplementationRootArgs) {
  const stages: RootConfigStages = {
    mapping: args.stageMapping,
    process: args.stageProcess,
    result: args.stageResult,
  };
  return (
    <RawErrorBoundary
      fallback={(error) => (
        <div
          data-ris-ui="full-impl-error"
          className="rounded-lg border border-red-200 bg-red-50 p-4"
        >
          <strong>Something went wrong.</strong>
          <p className="mt-2 font-mono text-[0.8125rem] break-all">
            {error?.message ?? String(error)}
          </p>
          {error?.stack != null && (
            <pre className="mt-2 max-h-[120px] overflow-auto text-[0.75rem]">
              {error.stack}
            </pre>
          )}
        </div>
      )}
      onError={(error, errorInfo) => {
        console.error(
          "[FullImplementation] Error boundary caught:",
          error,
          errorInfo
        );
      }}
    >
      <div data-ris-ui="full-impl-wrapper">
        <div className="mb-3 text-sm">
          <p className="mb-2">
            Download a CSV sample and upload it (drag & drop or picker). Layout:
            Name, Email, Age, Country. When the process completes (Result view),
            you can use Submit (mock) and export rows with errors.
          </p>
          <ul className="list-disc pl-5">
            {(Object.keys(CSV_SAMPLES) as SampleId[]).map((id) => {
              const ex = CSV_SAMPLES[id];
              return (
                <li key={ex.id} className="mb-1">
                  <button
                    type="button"
                    onClick={() => downloadExampleCsv(ex.csv, ex.filename)}
                    className="cursor-pointer border-none bg-transparent p-0 font-inherit text-inherit underline"
                  >
                    {ex.filename}
                  </button>
                  {" — "}
                  <span className="text-gray-600">{ex.description}</span>
                </li>
              );
            })}
          </ul>
        </div>
        <TailwindImporterRoot
          layout={layout}
          engine="auto"
          fuzzyMatch={args.fuzzyMatch}
          editingEnabled={args.editingEnabled}
          stages={stages}
          autoApplyMappingWhenMismatchesAtMost={
            args.autoApplyMappingWhenMismatchesAtMost
          }
          showErrorWhenMismatchesAbove={toShowErrorWhen(
            args.showErrorWhenMismatchesAbove
          )}
          onSubmit={(rows) => {
            args.onSubmit();
            alert(
              `Data submitted successfully (${Array.isArray(rows) ? rows.length : 0} rows).`
            );
          }}
        >
          <FullImplementationPhaseProgress />
          <TailwindImporterWorkflow
            submitLabel="Submit (mock)"
            cellErrorPlacement={args.cellErrorPlacement}
          />
        </TailwindImporterRoot>
      </div>
    </RawErrorBoundary>
  );
}

const meta: Meta<typeof FullImplementationDemo> = {
  title: "Tailwind/FullImplementation",
  component: FullImplementationDemo,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        story:
          "Full implementation: TailwindImporterRoot + TailwindImporterWorkflow with all pieces. Layout with validators per field; Submit disabled until no errors. Controls: Root, stages, cellErrorPlacement, onSubmit.",
      },
    },
  },
  args: {
    fuzzyMatch: true,
    editingEnabled: true,
    stageMapping: true,
    stageProcess: true,
    stageResult: true,
    autoApplyMappingWhenMismatchesAtMost: "never",
    showErrorWhenMismatchesAbove: undefined,
    cellErrorPlacement: "inline",
    onSubmit: () => {},
  },
  argTypes: {
    fuzzyMatch: {
      control: "boolean",
      description: "Allow fuzzy mapping suggestions",
      table: { category: "Root" },
    },
    editingEnabled: {
      control: "boolean",
      description: "Allow editing cells in result table",
      table: { category: "Root" },
    },
    stageMapping: {
      control: "boolean",
      description: "Show mapping screen",
      table: { category: "Stages" },
    },
    stageProcess: {
      control: "boolean",
      description: "Show process screen (progress/abort)",
      table: { category: "Stages" },
    },
    stageResult: {
      control: "boolean",
      description: "Show result view (grid, toolbar, pagination)",
      table: { category: "Stages" },
    },
    autoApplyMappingWhenMismatchesAtMost: {
      control: "select",
      options: ["never", 0, 1, 2, 3, 4, 5],
      description:
        'Auto-apply mapping when mismatches ≤ this; "never" = always show mapping.',
      table: { category: "Mapping" },
    },
    showErrorWhenMismatchesAbove: {
      control: { type: "number", min: 0, max: 20, step: 1 },
      description:
        "If set, show error view (TOO_MANY_MISMATCHES) when mismatches exceed this. Empty = no limit.",
      table: { category: "Mapping" },
    },
    cellErrorPlacement: {
      control: "select",
      options: ["inline", "below", "none"],
      description:
        "Where to show validation error per cell: inline, below, none.",
      table: { category: "Workflow" },
    },
    onSubmit: {
      action: "submit",
      description:
        "Mock: called when Submit (mock) is clicked. Also shows alert.",
      table: { category: "Mock" },
    },
  },
};

export default meta;

type Story = StoryObj<typeof FullImplementationDemo>;

/**
 * Full flow: upload CSV/Excel, map columns to layout fields,
 * run import, review and edit table, export or recover session.
 * Use controls to change mapping, fuzziness, editing, stages and mismatch limits.
 */
export const Default: Story = {
  args: {
    autoApplyMappingWhenMismatchesAtMost: 1,
  },
  render: (args) => <FullImplementationDemo {...args} />,
};
