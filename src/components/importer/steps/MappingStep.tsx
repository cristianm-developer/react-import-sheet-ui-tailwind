import * as React from "react";

export interface MappingStepProps {
  className?: string;
  style?: React.CSSProperties;
}

export function MappingStep({ className, style }: MappingStepProps): React.ReactElement {
  return (
    <div className={`ris-mapping-step ${className ?? ""}`.trim()} style={style} data-ris-step="mapping">
      MappingStep placeholder — useRawMappingTable / useRawMappingRow
    </div>
  );
}
