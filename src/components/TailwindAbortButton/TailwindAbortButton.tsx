import { forwardRef } from "react";
import { RawAbortButton } from "@cristianm/react-import-sheet-ui-raw";
import { useImporterTheme } from "../../shared/ThemeContext";
import { cn } from "../../shared/cn";
import { ROUNDED_CLASSES } from "../../shared/theme";
import type { TailwindAbortButtonProps } from "./types";

export const TailwindAbortButton = forwardRef<
  HTMLButtonElement,
  TailwindAbortButtonProps
>(function TailwindAbortButton(
  { children, className, style, disabled, "aria-label": ariaLabel },
  ref
) {
  const theme = useImporterTheme();
  const rounded = ROUNDED_CLASSES[theme.rounded ?? "lg"];
  const secondaryClasses =
    theme.colors?.secondary ?? "bg-gray-200 text-gray-800 hover:bg-gray-300";
  const baseClasses = cn(
    "px-4 py-2 font-medium transition-colors",
    "disabled:opacity-50 disabled:cursor-not-allowed",
    secondaryClasses,
    rounded,
    className
  );
  return (
    <RawAbortButton
      ref={ref}
      className={baseClasses}
      style={style}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </RawAbortButton>
  );
});
