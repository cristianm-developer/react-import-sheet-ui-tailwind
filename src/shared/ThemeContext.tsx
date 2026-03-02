import { createContext, useContext, type ReactNode } from "react";
import type { ImporterTheme } from "./theme";
import { DEFAULT_ROUNDED, DEFAULT_THEME_COLORS } from "./theme";

const defaultTheme: ImporterTheme = {
  rounded: DEFAULT_ROUNDED,
  colors: DEFAULT_THEME_COLORS,
};

export const ImporterThemeContext = createContext<ImporterTheme>(defaultTheme);

export function ImporterThemeProvider({
  theme,
  children,
}: {
  theme?: Partial<ImporterTheme>;
  children: ReactNode;
}) {
  const merged: ImporterTheme = {
    rounded: theme?.rounded ?? defaultTheme.rounded,
    colors: { ...defaultTheme.colors, ...theme?.colors },
  };
  return (
    <ImporterThemeContext.Provider value={merged}>
      {children}
    </ImporterThemeContext.Provider>
  );
}

export function useImporterTheme(): ImporterTheme {
  return useContext(ImporterThemeContext);
}
