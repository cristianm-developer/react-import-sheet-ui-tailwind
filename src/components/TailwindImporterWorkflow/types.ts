import type { CSSProperties, ReactNode } from "react";
import type { MappingErrorDetail } from "@cristianm/react-import-sheet-ui-raw";
import type { ImporterTheme } from "../../shared/theme";

export interface TailwindImporterWorkflowErrorOptions {
  mappingErrorDetail: MappingErrorDetail | null;
}

export type CellErrorPlacement = "inline" | "below" | "none";

export interface TailwindImporterWorkflowProps {
  /** Theme (rounded, colors) propagated to all Tailwind children */
  theme?: Partial<ImporterTheme>;
  className?: string;
  style?: CSSProperties;
  renderIdle?: () => ReactNode;
  renderMapping?: () => ReactNode;
  renderProcess?: () => ReactNode;
  renderResult?: () => ReactNode;
  renderError?: (options: TailwindImporterWorkflowErrorOptions) => ReactNode;
  submitLabel?: ReactNode;
  cellErrorPlacement?: CellErrorPlacement;
}
