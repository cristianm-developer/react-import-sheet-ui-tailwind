import * as React from "react";

export interface GridCellProps {
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export function GridCell({ className, style, children }: GridCellProps): React.ReactElement {
  return (
    <div className={`ris-grid-cell ${className ?? ""}`.trim()} style={style} data-ris-part="grid-cell">
      {children ?? "GridCell placeholder"}
    </div>
  );
}
