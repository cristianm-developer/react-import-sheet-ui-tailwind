import type { CSSProperties, ReactNode } from "react";
import type { UseRawProgressReturn } from "@cristianm/react-import-sheet-ui-raw";

export interface TailwindProgressDisplayProps {
  children: (state: UseRawProgressReturn) => ReactNode;
  className?: string;
  style?: CSSProperties;
  onProgress?: (detail: { globalPercent?: number }) => void;
}
