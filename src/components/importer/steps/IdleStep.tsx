import * as React from "react";

export interface IdleStepProps {
  className?: string;
  style?: React.CSSProperties;
}

export function IdleStep({ className, style }: IdleStepProps): React.ReactElement {
  return (
    <div className={`ris-idle-step ${className ?? ""}`.trim()} style={style} data-ris-step="idle">
      IdleStep placeholder — useRawFilePicker
    </div>
  );
}
