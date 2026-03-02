import { forwardRef } from "react";
import { RawImportAction } from "@cristianm/react-import-sheet-ui-raw";
import { cn } from "../../shared/cn";
import type { TailwindImportActionProps } from "./types";

export const TailwindImportAction = forwardRef<
  HTMLDivElement,
  TailwindImportActionProps
>(function TailwindImportAction({ children, className, style }, ref) {
  const baseClasses = cn("inline-flex", className);
  return (
    <RawImportAction ref={ref} className={baseClasses} style={style}>
      {children}
    </RawImportAction>
  );
});
