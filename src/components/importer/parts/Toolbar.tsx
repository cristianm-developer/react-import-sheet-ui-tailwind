import * as React from "react";

export interface ToolbarProps {
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export function Toolbar({ className, style, children }: ToolbarProps): React.ReactElement {
  return (
    <div className={`ris-toolbar ${className ?? ""}`.trim()} style={style} data-ris-part="toolbar" role="toolbar">
      {children ?? "Toolbar placeholder"}
    </div>
  );
}
