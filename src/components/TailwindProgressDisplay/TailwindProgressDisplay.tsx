import { forwardRef } from "react";
import { RawProgressDisplay } from "@cristianm/react-import-sheet-ui-raw";
import { useImporterTheme } from "../../shared/ThemeContext";
import { cn } from "../../shared/cn";
import { ROUNDED_CLASSES } from "../../shared/theme";
import type { TailwindProgressDisplayProps } from "./types";

export const TailwindProgressDisplay = forwardRef<
  HTMLDivElement,
  TailwindProgressDisplayProps
>(function TailwindProgressDisplay(
  { children, className, style, onProgress },
  ref
) {
  const theme = useImporterTheme();
  const rounded = ROUNDED_CLASSES[theme.rounded ?? "lg"];
  const baseClasses = cn(
    "w-full bg-gray-200 overflow-hidden",
    rounded,
    className
  );
  return (
    <RawProgressDisplay
      ref={ref}
      className={baseClasses}
      style={style}
      onProgress={onProgress}
    >
      {children}
    </RawProgressDisplay>
  );
});
