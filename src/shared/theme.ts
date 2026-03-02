/**
 * Border radius options for components.
 * Maps to Tailwind rounded-* classes.
 */
export type RoundedValue = "none" | "sm" | "md" | "lg" | "xl" | "full";

/**
 * Theme colors for semantic styling.
 * Each key can be a Tailwind class string (e.g. "bg-blue-600 text-white")
 * or a token that the lib maps internally.
 */
export interface ThemeColors {
  /** Primary actions, accents */
  primary?: string;
  /** Secondary actions, backgrounds */
  secondary?: string;
  /** Tertiary / neutral */
  tertiary?: string;
  /** Error state (red) */
  red?: string;
  /** Success state (green) */
  green?: string;
  /** Warning state */
  warning?: string;
}

/**
 * Theme configuration propagated by TailwindImporterWorkflow to children.
 */
export interface ImporterTheme {
  rounded?: RoundedValue;
  colors?: ThemeColors;
}

/**
 * Default rounded value.
 */
export const DEFAULT_ROUNDED: RoundedValue = "lg";

/**
 * Maps RoundedValue to Tailwind rounded-* class.
 */
export const ROUNDED_CLASSES: Record<RoundedValue, string> = {
  none: "rounded-none",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  full: "rounded-full",
};

/**
 * Default theme colors (Tailwind classes).
 */
export const DEFAULT_THEME_COLORS: ThemeColors = {
  primary: "bg-blue-600 text-white hover:bg-blue-700",
  secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
  tertiary: "bg-gray-100 text-gray-600",
  red: "bg-red-100 text-red-800 border-red-200",
  green: "bg-green-100 text-green-800 border-green-200",
  warning: "bg-amber-100 text-amber-800 border-amber-200",
};
