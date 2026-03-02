import type { CSSProperties, ReactNode } from "react";
import type { UseRawStatusReturn } from "@cristianm/react-import-sheet-ui-raw";

export interface TailwindStatusIndicatorProps {
  children: (state: UseRawStatusReturn) => ReactNode;
  className?: string;
  style?: CSSProperties;
}
