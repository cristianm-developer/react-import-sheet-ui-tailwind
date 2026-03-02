import { forwardRef } from "react";
import { RawStatusIndicator } from "@cristianm/react-import-sheet-ui-raw";
import { cn } from "../../shared/cn";
import type { TailwindStatusIndicatorProps } from "./types";

export const TailwindStatusIndicator = forwardRef<
  HTMLDivElement,
  TailwindStatusIndicatorProps
>(function TailwindStatusIndicator({ children, className, style }, ref) {
  const baseClasses = cn("text-sm text-gray-600", className);
  return (
    <RawStatusIndicator ref={ref} className={baseClasses} style={style}>
      {children}
    </RawStatusIndicator>
  );
});
