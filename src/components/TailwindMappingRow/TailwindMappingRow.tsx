import { forwardRef } from "react";
import { RawMappingRow } from "@cristianm/react-import-sheet-ui-raw";
import { cn } from "../../shared/cn";
import type { TailwindMappingRowProps } from "./types";

export const TailwindMappingRow = forwardRef<
  HTMLDivElement,
  TailwindMappingRowProps
>(function TailwindMappingRow({ rowContext, children, className, style }, ref) {
  const baseClasses = cn(
    "flex items-center gap-4 px-4 py-3 bg-white hover:bg-gray-50",
    "min-w-0",
    className
  );
  return (
    <RawMappingRow
      ref={ref}
      rowContext={rowContext}
      className={baseClasses}
      style={style}
    >
      {children}
    </RawMappingRow>
  );
});
