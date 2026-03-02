import type { CSSProperties, ReactNode } from "react";
import type { RawMappingSuggestContext } from "@cristianm/react-import-sheet-ui-raw";
import type { UseRawMappingSuggestReturn } from "@cristianm/react-import-sheet-ui-raw";

export interface TailwindMappingSuggestProps {
  columnContext: RawMappingSuggestContext;
  children: (state: UseRawMappingSuggestReturn) => ReactNode;
  className?: string;
  style?: CSSProperties;
}
