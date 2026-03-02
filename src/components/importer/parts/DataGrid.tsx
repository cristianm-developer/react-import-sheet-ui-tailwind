import * as React from "react";

export interface DataGridProps {
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export function DataGrid({ className, style, children }: DataGridProps): React.ReactElement {
  return (
    <div className={`ris-data-grid ${className ?? ""}`.trim()} style={style} data-ris-part="data-grid">
      {children ?? "DataGrid placeholder"}
    </div>
  );
}
