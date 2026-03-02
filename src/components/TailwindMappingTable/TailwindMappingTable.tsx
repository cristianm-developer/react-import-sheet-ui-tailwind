import { forwardRef } from "react";
import { RawMappingTable } from "@cristianm/react-import-sheet-ui-raw";
import { useImporterTheme } from "../../shared/ThemeContext";
import { cn } from "../../shared/cn";
import { ROUNDED_CLASSES } from "../../shared/theme";
import type { TailwindMappingTableProps } from "./types";

export const TailwindMappingTable = forwardRef<
  HTMLDivElement,
  TailwindMappingTableProps
>(function TailwindMappingTable({ children, className, style }, ref) {
  const theme = useImporterTheme();
  const rounded = ROUNDED_CLASSES[theme.rounded ?? "lg"];
  const baseClasses = cn(
    "border border-gray-200 rounded-t-lg overflow-hidden",
    "divide-y divide-gray-200",
    rounded,
    className
  );
  return (
    <RawMappingTable ref={ref} className={baseClasses} style={style}>
      {children}
    </RawMappingTable>
  );
});
