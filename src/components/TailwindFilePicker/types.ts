import type { CSSProperties, ReactNode } from "react";
import type { UseRawFilePickerReturn } from "@cristianm/react-import-sheet-ui-raw";

export interface TailwindFilePickerProps {
  children: (state: UseRawFilePickerReturn) => ReactNode;
  className?: string;
  style?: CSSProperties;
}
