import { forwardRef } from "react";
import { RawImporterRoot } from "@cristianm/react-import-sheet-ui-raw";
import { ImporterThemeProvider } from "../../shared/ThemeContext";
import type { TailwindImporterRootProps } from "./types";

export const TailwindImporterRoot = forwardRef<
  HTMLDivElement,
  TailwindImporterRootProps
>(function TailwindImporterRoot(
  { children, theme, className, style, ...rootOptions },
  ref
) {
  return (
    <RawImporterRoot
      ref={ref}
      className={className}
      style={style}
      {...rootOptions}
    >
      <ImporterThemeProvider theme={theme}>{children}</ImporterThemeProvider>
    </RawImporterRoot>
  );
});
