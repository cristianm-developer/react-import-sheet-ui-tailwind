import * as React from "react";

export type ThemeContextValue = Record<string, unknown>;

const ThemeContext = React.createContext<ThemeContextValue | null>(null);

export function ThemeProvider({
  children,
  value,
}: {
  children: React.ReactNode;
  value?: ThemeContextValue;
}) {
  return (
    <ThemeContext.Provider value={value ?? null}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue | null {
  return React.useContext(ThemeContext);
}
