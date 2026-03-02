import { useStatusView } from "@cristianm/react-import-sheet-ui-tailwind/hooks";
import { LoadSampleButton } from "./LoadSampleButton";
import type { ReactNode } from "react";

export function MappingPhaseGate({
  children,
  fallback,
}: {
  children: ReactNode;
  fallback?: ReactNode;
}) {
  const { view } = useStatusView();

  if (view === "mapping") {
    return <>{children}</>;
  }

  if (view === "idle") {
    return (
      <div className="space-y-4">
        <p className="text-sm text-gray-600">
          Load a sample file to see the mapping components.
        </p>
        {fallback ?? <LoadSampleButton sampleId="needs-mapping" />}
      </div>
    );
  }

  if (view === "process") {
    return (
      <p className="text-sm text-gray-600">
        Processing... (mapping will appear shortly)
      </p>
    );
  }

  if (view === "result" || view === "error") {
    return (
      <div className="space-y-4">
        <p className="text-sm text-gray-600">
          Load another file to see the mapping phase again.
        </p>
        <LoadSampleButton sampleId="needs-mapping">
          Load sample file again
        </LoadSampleButton>
      </div>
    );
  }

  return <>{fallback ?? <LoadSampleButton sampleId="needs-mapping" />}</>;
}

export function ProcessPhaseGate({
  children,
  fallback,
}: {
  children: ReactNode;
  fallback?: ReactNode;
}) {
  const { view } = useStatusView();

  if (view === "process") {
    return <>{children}</>;
  }

  if (view === "idle" || view === "mapping") {
    return (
      <div className="space-y-4">
        <p className="text-sm text-gray-600">
          Load a file and run import to see the process phase. (Process may be
          brief with small files.)
        </p>
        {fallback ?? <LoadSampleButton sampleId="valid-data" />}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600">
        Load another file and run import to see the process phase again.
      </p>
      {fallback ?? (
        <LoadSampleButton sampleId="valid-data">
          Load sample file again
        </LoadSampleButton>
      )}
    </div>
  );
}
