import type { CSSProperties, ReactNode } from "react";
import type { RawImporterRootProps } from "@cristianm/react-import-sheet-ui-raw";
import type { ImporterTheme } from "../../shared/theme";

export interface TailwindImporterRootProps extends Omit<
  RawImporterRootProps,
  "className" | "style"
> {
  children: ReactNode;
  /** Theme (rounded, colors) propagated to Tailwind children */
  theme?: Partial<ImporterTheme>;
  className?: string;
  style?: CSSProperties;
}
