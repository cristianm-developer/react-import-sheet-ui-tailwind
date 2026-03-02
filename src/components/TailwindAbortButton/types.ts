import type { CSSProperties, ReactNode } from "react";

export interface TailwindAbortButtonProps {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  disabled?: boolean;
  "aria-label"?: string;
}
