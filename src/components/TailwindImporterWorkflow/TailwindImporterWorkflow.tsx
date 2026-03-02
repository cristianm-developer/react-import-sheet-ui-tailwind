import { forwardRef, type ReactNode, useContext, useEffect } from "react";
import {
  useStatusView,
  useRawAbort,
  RawViewPhaseProvider,
  RawDataTableProvider,
  useRawTableHead,
  useRawTableRow,
  useRawCell,
  useRawErrorBadge,
  useRawFilterToggle,
  useRawExport,
  useRawPagination,
  useRawPersistence,
  useRawSubmitStatus,
  useRawRemoveRow,
  useConvert,
  RootConfigContext,
} from "@cristianm/react-import-sheet-ui-raw";
import {
  ImporterThemeProvider,
  useImporterTheme,
} from "../../shared/ThemeContext";
import { cn } from "../../shared/cn";
import { ROUNDED_CLASSES } from "../../shared/theme";
import { TailwindFilePicker } from "../TailwindFilePicker";
import { TailwindMappingTable } from "../TailwindMappingTable";
import { TailwindMappingRow } from "../TailwindMappingRow";
import { TailwindMappingSuggest } from "../TailwindMappingSuggest";
import { TailwindImportAction } from "../TailwindImportAction";
import { TailwindProgressDisplay } from "../TailwindProgressDisplay";
import { TailwindStatusIndicator } from "../TailwindStatusIndicator";
import { TailwindAbortButton } from "../TailwindAbortButton";
import type { MappingErrorDetail } from "@cristianm/react-import-sheet-ui-raw";
import type {
  TailwindImporterWorkflowProps,
  CellErrorPlacement,
} from "./types";

function BackToFileButton({
  children = "Choose another file",
  "aria-label": ariaLabel = "Cancel and choose another file",
}: {
  children?: ReactNode;
  "aria-label"?: string;
}) {
  const { abort } = useRawAbort();
  return (
    <button
      type="button"
      onClick={abort}
      aria-label={ariaLabel}
      className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300"
    >
      {children}
    </button>
  );
}

function DefaultIdle() {
  return (
    <TailwindFilePicker>
      {(state) => (
        <span className="text-gray-600">
          {state.isDragging ? "Drop file here" : "Click or drop file here"}
        </span>
      )}
    </TailwindFilePicker>
  );
}

function DefaultMapping() {
  return (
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
                    ) : null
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
  );
}

function DefaultMappingWithAction() {
  const theme = useImporterTheme();
  const primaryClasses =
    theme.colors?.primary ?? "bg-blue-600 text-white hover:bg-blue-700";
  const rounded = ROUNDED_CLASSES[theme.rounded ?? "lg"];

  return (
    <div className="space-y-4">
      <DefaultMapping />
      <div className="flex items-center gap-3" role="group">
        <TailwindImportAction>
          {(state) => (
            <button
              type="button"
              disabled={state.disabled}
              onClick={state.runImport}
              aria-label="Run import"
              className={cn(
                "px-4 py-2 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
                primaryClasses,
                rounded
              )}
            >
              Import
            </button>
          )}
        </TailwindImportAction>
        <BackToFileButton>Choose another file</BackToFileButton>
      </div>
    </div>
  );
}

function DefaultProcess() {
  return (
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
        {(state) => <span>{state.status}</span>}
      </TailwindStatusIndicator>
      <TailwindAbortButton />
    </div>
  );
}

function DefaultError({
  mappingErrorDetail,
}: {
  mappingErrorDetail: MappingErrorDetail | null;
}) {
  if (mappingErrorDetail?.code === "TOO_MANY_MISMATCHES") {
    return (
      <div
        className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-800"
        role="alert"
      >
        <p>
          Too many column mismatches ({mappingErrorDetail.mismatchCount}).
          Maximum allowed: {mappingErrorDetail.maxAllowed}.
        </p>
        <BackToFileButton>Choose another file</BackToFileButton>
      </div>
    );
  }
  return <DefaultIdle />;
}

export const TailwindImporterWorkflow = forwardRef<
  HTMLDivElement,
  TailwindImporterWorkflowProps
>(function TailwindImporterWorkflow(
  {
    theme,
    className,
    style,
    renderIdle,
    renderMapping,
    renderProcess,
    renderResult,
    renderError,
    submitLabel,
    cellErrorPlacement = "inline",
  },
  ref
) {
  const rootConfig = useContext(RootConfigContext);
  const {
    convert,
    convertResult: convertResultFromConvert,
    convertedSheet,
  } = useConvert();
  const { view, mappingErrorDetail, status } = useStatusView();

  // Headless requires an explicit convert() call after parsing to enter mapping (convertResult)
  // or proceed to validation/transform (convertedSheet). The Raw workflow is hook-first,
  // so this orchestrator triggers convert automatically.
  useEffect(() => {
    if (convertedSheet != null) return;
    if (convertResultFromConvert != null) return;
    // Try convert whenever status changes; convert() is a no-op until rawData+layout exist.
    convert({ fuzzyHeaders: rootConfig?.fuzzyMatch ?? true });
  }, [
    convert,
    convertedSheet,
    convertResultFromConvert,
    rootConfig?.fuzzyMatch,
    status,
  ]);

  let content: ReactNode;
  switch (view) {
    case "idle":
      content = renderIdle ? renderIdle() : <DefaultIdle />;
      break;
    case "mapping":
      content = renderMapping ? renderMapping() : <DefaultMappingWithAction />;
      break;
    case "process":
      content = renderProcess ? renderProcess() : <DefaultProcess />;
      break;
    case "result":
      content = renderResult ? (
        renderResult()
      ) : (
        <DefaultResult
          submitLabel={submitLabel}
          cellErrorPlacement={cellErrorPlacement}
        />
      );
      break;
    case "error":
      content = renderError ? (
        renderError({ mappingErrorDetail })
      ) : (
        <DefaultError mappingErrorDetail={mappingErrorDetail} />
      );
      break;
    default:
      content = renderIdle ? renderIdle() : <DefaultIdle />;
  }

  const wrappedContent = theme ? (
    <ImporterThemeProvider theme={theme}>{content}</ImporterThemeProvider>
  ) : (
    content
  );

  return (
    <div
      ref={ref}
      className={cn("space-y-4", className)}
      style={style}
      data-ris-ui="tailwind-importer-workflow"
    >
      {wrappedContent}
    </div>
  );
});

function DefaultResult({
  submitLabel,
  cellErrorPlacement,
}: {
  submitLabel?: ReactNode;
  cellErrorPlacement?: CellErrorPlacement;
}) {
  return (
    <RawViewPhaseProvider>
      <ResultToolbar submitLabel={submitLabel} />
      <RawDataTableProvider>
        <ResultGrid cellErrorPlacement={cellErrorPlacement} />
      </RawDataTableProvider>
      <ResultFooter />
    </RawViewPhaseProvider>
  );
}

function ResultToolbar({ submitLabel }: { submitLabel?: ReactNode } = {}) {
  const filter = useRawFilterToggle();
  const exportApi = useRawExport();
  const { isSubmitted, markSubmitted, canSubmit } = useRawSubmitStatus();
  return (
    <div className="flex flex-wrap items-center gap-2 py-2" role="toolbar">
      {isSubmitted ? (
        <span className="text-sm text-green-600" role="status">
          Submitted. You can download the file below.
        </span>
      ) : null}
      <BackToFileButton aria-label="Import another file">
        New file
      </BackToFileButton>
      <button
        type="button"
        onClick={() =>
          filter.setFilterMode(
            filter.filterMode === "all" ? "errors-only" : "all"
          )
        }
        aria-pressed={filter.filterMode === "errors-only"}
        className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300"
      >
        {filter.filterMode === "all" ? "All" : "Errors only"}
      </button>
      <button
        type="button"
        onClick={() => exportApi.downloadCSV?.()}
        className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300"
      >
        Export CSV
      </button>
      <button
        type="button"
        onClick={() => exportApi.downloadJSON?.()}
        className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300"
      >
        Export JSON
      </button>
      {!isSubmitted ? (
        <button
          type="button"
          disabled={!canSubmit}
          onClick={() => markSubmitted()}
          className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          aria-label={typeof submitLabel === "string" ? submitLabel : "Submit"}
        >
          {submitLabel ?? "Submit"}
        </button>
      ) : null}
    </div>
  );
}

function ResultGrid({
  cellErrorPlacement,
}: {
  cellErrorPlacement?: CellErrorPlacement;
}) {
  const { headers } = useRawTableHead();
  const { visibleSheetIndices } = useRawPagination();
  const { canRemoveRow } = useRawRemoveRow();

  return (
    <table
      className="min-w-full border-collapse border border-gray-200"
      role="grid"
    >
      <thead>
        <tr className="bg-gray-100">
          {headers.map((h) => (
            <th
              key={h.id}
              scope="col"
              role="columnheader"
              className="px-4 py-2 text-left text-sm font-medium text-gray-900 border-b border-gray-200"
            >
              {h.label}
            </th>
          ))}
          {canRemoveRow ? (
            <th
              scope="col"
              role="columnheader"
              className="px-4 py-2 text-left text-sm font-medium text-gray-900 border-b border-gray-200"
            >
              Actions
            </th>
          ) : null}
        </tr>
      </thead>
      <tbody>
        {visibleSheetIndices.map((sheetIndex) => (
          <ResultRow
            key={sheetIndex}
            index={sheetIndex}
            headerIds={headers.map((h) => h.id)}
            showRemoveAction={canRemoveRow}
            cellErrorPlacement={cellErrorPlacement}
          />
        ))}
      </tbody>
    </table>
  );
}

function ResultRow({
  index,
  headerIds,
  showRemoveAction,
  cellErrorPlacement = "inline",
}: {
  index: number;
  headerIds: string[];
  showRemoveAction?: boolean;
  cellErrorPlacement?: CellErrorPlacement;
}) {
  const row = useRawTableRow({ index });
  const { removeRow, canRemoveRow } = useRawRemoveRow();
  const { isSubmitted } = useRawSubmitStatus();
  const showDelete = showRemoveAction && canRemoveRow && !isSubmitted;

  return (
    <tr
      key={index}
      {...row.getRowProps()}
      className="border-b border-gray-200 hover:bg-gray-50"
    >
      {headerIds.map((fieldId) => (
        <ResultCell
          key={fieldId}
          rowIndex={index}
          fieldId={fieldId}
          cellErrorPlacement={cellErrorPlacement}
        />
      ))}
      {showDelete ? (
        <td role="gridcell" className="px-4 py-2">
          <button
            type="button"
            onClick={() => removeRow(index)}
            aria-label={`Remove row ${index + 1}`}
            className="text-sm text-red-600 hover:text-red-800"
          >
            Remove row
          </button>
        </td>
      ) : null}
    </tr>
  );
}

function ResultCell({
  rowIndex,
  fieldId,
  cellErrorPlacement = "inline",
}: {
  rowIndex: number;
  fieldId: string;
  cellErrorPlacement?: CellErrorPlacement;
}) {
  const cell = useRawCell({ rowIndex, fieldId });
  const error = cell.errors?.[0];
  const badge = useRawErrorBadge({
    error: error ?? null,
    translateError: undefined,
  });
  const showError = cellErrorPlacement !== "none" && badge.message;
  const errorSlot = showError && (
    <span {...cell.getErrorProps()} className="text-xs text-red-600">
      {badge.message}
    </span>
  );

  return (
    <td {...cell.getCellProps()} className="px-4 py-2 text-sm">
      {cellErrorPlacement === "below" ? (
        <>
          <div>
            {cell.isEditing ? (
              <input
                {...cell.getEditInputProps()}
                className="w-full px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
              />
            ) : (
              <span>{String(cell.value ?? "")}</span>
            )}
          </div>
          {showError ? <div>{errorSlot}</div> : null}
        </>
      ) : (
        <>
          {cell.isEditing ? (
            <input
              {...cell.getEditInputProps()}
              className="w-full px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
            />
          ) : (
            <span>{String(cell.value ?? "")}</span>
          )}
          {cellErrorPlacement === "inline" && errorSlot}
        </>
      )}
    </td>
  );
}

function ResultFooter() {
  const pagination = useRawPagination();
  const persistence = useRawPersistence();

  return (
    <div
      className="flex flex-wrap items-center justify-between gap-2 py-4"
      role="contentinfo"
    >
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={pagination.page <= 1}
          onClick={() => pagination.setPage(pagination.page - 1)}
          aria-label="Previous page"
          className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 disabled:opacity-50"
        >
          Previous
        </button>
        <span className="text-sm text-gray-600">
          Page {pagination.page} of{" "}
          {Math.max(1, Math.ceil(pagination.totalRows / pagination.pageSize))}
        </span>
        <button
          type="button"
          disabled={
            pagination.page >=
            Math.ceil(pagination.totalRows / pagination.pageSize)
          }
          onClick={() => pagination.setPage(pagination.page + 1)}
          aria-label="Next page"
          className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 disabled:opacity-50"
        >
          Next
        </button>
      </div>
      {persistence.hasRecoverableSession ? (
        <div className="flex gap-2">
          <button
            type="button"
            onClick={persistence.recoverSession}
            className="px-3 py-1.5 text-sm font-medium text-blue-600 hover:text-blue-800"
          >
            Recover session
          </button>
          <button
            type="button"
            onClick={persistence.clearSession}
            className="px-3 py-1.5 text-sm font-medium text-gray-600 hover:text-gray-800"
          >
            Clear
          </button>
        </div>
      ) : null}
    </div>
  );
}
