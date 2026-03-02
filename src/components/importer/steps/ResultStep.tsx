import * as React from "react";

export interface ResultStepProps {
  className?: string;
  style?: React.CSSProperties;
}

export function ResultStep({ className, style }: ResultStepProps): React.ReactElement {
  return (
    <div className={`ris-result-step ${className ?? ""}`.trim()} style={style} data-ris-step="result">
      ResultStep placeholder — useRawDataTable / pagination
    </div>
  );
}
