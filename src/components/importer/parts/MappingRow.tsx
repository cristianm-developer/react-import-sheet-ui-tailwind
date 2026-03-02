import * as React from "react";

export interface MappingRowProps {
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export function MappingRow({ className, style, children }: MappingRowProps): React.ReactElement {
  return (
    <div className={`ris-mapping-row ${className ?? ""}`.trim()} style={style} data-ris-part="mapping-row">
      {children ?? "MappingRow placeholder"}
    </div>
  );
}
