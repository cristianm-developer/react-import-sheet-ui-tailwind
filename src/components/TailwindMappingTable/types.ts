import type { CSSProperties, ReactNode } from "react";
import type { UseRawMappingTableReturn } from "@cristianm/react-import-sheet-ui-raw";

export interface TailwindMappingTableProps {
  children: (state: UseRawMappingTableReturn) => ReactNode;
  className?: string;
  style?: CSSProperties;
}
