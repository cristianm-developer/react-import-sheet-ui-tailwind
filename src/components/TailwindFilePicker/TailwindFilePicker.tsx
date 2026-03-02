import { forwardRef } from "react";
import { RawFilePicker } from "@cristianm/react-import-sheet-ui-raw";
import { useImporterTheme } from "../../shared/ThemeContext";
import { cn } from "../../shared/cn";
import { ROUNDED_CLASSES } from "../../shared/theme";
import type { TailwindFilePickerProps } from "./types";

export const TailwindFilePicker = forwardRef<
  HTMLDivElement,
  TailwindFilePickerProps
>(function TailwindFilePicker({ children, className, style }, ref) {
  const theme = useImporterTheme();
  const rounded = ROUNDED_CLASSES[theme.rounded ?? "lg"];
  const baseClasses = cn(
    "border-2 border-dashed border-gray-300 p-8 text-center transition-colors",
    "hover:border-gray-400 hover:bg-gray-50",
    "focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-200",
    rounded,
    className
  );
  return (
    <div className="[&_input[type=file]]:absolute [&_input[type=file]]:w-0 [&_input[type=file]]:h-0 [&_input[type=file]]:opacity-0 [&_input[type=file]]:overflow-hidden [&_input[type=file]]:-z-10">
      <RawFilePicker ref={ref} className={baseClasses} style={style}>
        {(state) => children(state)}
      </RawFilePicker>
    </div>
  );
});
