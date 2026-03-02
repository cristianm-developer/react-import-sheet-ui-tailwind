import { forwardRef } from "react";
import { RawMappingSuggest } from "@cristianm/react-import-sheet-ui-raw";
import { useImporterTheme } from "../../shared/ThemeContext";
import { cn } from "../../shared/cn";
import { ROUNDED_CLASSES } from "../../shared/theme";
import type { TailwindMappingSuggestProps } from "./types";

export const TailwindMappingSuggest = forwardRef<
  HTMLDivElement,
  TailwindMappingSuggestProps
>(function TailwindMappingSuggest(
  { columnContext, children, className, style },
  ref
) {
  const theme = useImporterTheme();
  const rounded = ROUNDED_CLASSES[theme.rounded ?? "lg"];
  const baseClasses = cn(
    "inline-flex items-center px-2 py-0.5 text-xs font-medium",
    "bg-blue-100 text-blue-800",
    rounded,
    className
  );
  return (
    <RawMappingSuggest
      ref={ref}
      columnContext={columnContext}
      className={baseClasses}
      style={style}
    >
      {children}
    </RawMappingSuggest>
  );
});
