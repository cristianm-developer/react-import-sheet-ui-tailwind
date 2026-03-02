import type { CSSProperties, ReactNode } from "react";
import type { UseRawImportActionReturn } from "@cristianm/react-import-sheet-ui-raw";

export interface TailwindImportActionProps {
  children: (state: UseRawImportActionReturn) => ReactNode;
  className?: string;
  style?: CSSProperties;
}
