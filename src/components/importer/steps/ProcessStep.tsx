import * as React from "react";

export interface ProcessStepProps {
  className?: string;
  style?: React.CSSProperties;
}

export function ProcessStep({ className, style }: ProcessStepProps): React.ReactElement {
  return (
    <div className={`ris-process-step ${className ?? ""}`.trim()} style={style} data-ris-step="process">
      ProcessStep placeholder — useRawProgress / useRawStatus
    </div>
  );
}
