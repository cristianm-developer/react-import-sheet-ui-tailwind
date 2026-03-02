import type { CSSProperties, ReactNode } from "react";
import type { RawMappingRowContext } from "@cristianm/react-import-sheet-ui-raw";
import type { UseRawMappingRowReturn } from "@cristianm/react-import-sheet-ui-raw";

export interface TailwindMappingRowProps {
  rowContext: RawMappingRowContext;
  children: (state: UseRawMappingRowReturn) => ReactNode;
  className?: string;
  style?: CSSProperties;
}
