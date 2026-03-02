/**
 * @cristianm/react-import-sheet-ui-tailwind
 * UI for sheet/Excel/CSV import with Tailwind CSS.
 * Wrapper over @cristianm/react-import-sheet-ui-raw.
 */

// Components
export {
  TailwindImporterRoot,
  TailwindFilePicker,
  TailwindMappingTable,
  TailwindMappingRow,
  TailwindMappingSuggest,
  TailwindImportAction,
  TailwindProgressDisplay,
  TailwindStatusIndicator,
  TailwindAbortButton,
  TailwindImporterWorkflow,
} from "./components";

export type {
  TailwindImporterRootProps,
  TailwindFilePickerProps,
  TailwindMappingTableProps,
  TailwindMappingRowProps,
  TailwindMappingSuggestProps,
  TailwindImportActionProps,
  TailwindProgressDisplayProps,
  TailwindStatusIndicatorProps,
  TailwindAbortButtonProps,
  TailwindImporterWorkflowProps,
  TailwindImporterWorkflowErrorOptions,
  CellErrorPlacement,
} from "./components";

// Hooks
export {
  useStatusView,
  useRawFilePicker,
  useRawMappingTable,
  useRawMappingRow,
  useRawMappingSuggest,
  useRawImportAction,
  useRawProgress,
  useRawStatus,
  useRawAbort,
  useImporter,
  useAutoConvert,
} from "./hooks";

export type { UseStatusViewReturn, MappingErrorDetail } from "./hooks";

// Shared
export { cn, useImporterTheme, ImporterThemeProvider } from "./shared";
export type { RoundedValue, ThemeColors, ImporterTheme } from "./shared";
export {
  DEFAULT_ROUNDED,
  ROUNDED_CLASSES,
  DEFAULT_THEME_COLORS,
} from "./shared";
