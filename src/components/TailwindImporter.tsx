import * as React from "react";

export interface TailwindImporterProps {
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export function TailwindImporter({ className, style, children }: TailwindImporterProps): React.ReactElement {
  return (
    <div
      className={`ris-tailwind-importer ${className ?? ""}`.trim()}
      style={style}
      data-ris-root
      ref={undefined}
    >
      {children ?? "TailwindImporter placeholder — uses RawImporterWorkflow + steps/parts"}
    </div>
  );
}
