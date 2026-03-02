import { useImporter } from "@cristianm/react-import-sheet-ui-tailwind/hooks";
import { CSV_SAMPLES, type SampleId } from "../_fixtures/samples";
import type { ReactNode } from "react";

export function LoadSampleButton({
  children = "Load sample file",
  onLoaded,
  sampleId = "needs-mapping",
}: {
  children?: ReactNode;
  onLoaded?: () => void;
  sampleId?: SampleId;
}) {
  const { processFile } = useImporter();
  const sample = CSV_SAMPLES[sampleId];

  const handleClick = () => {
    const blob = new Blob([sample.csv], { type: "text/csv" });
    const file = new File([blob], sample.filename, { type: "text/csv" });
    processFile(file);
    onLoaded?.();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="px-4 py-2 font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
    >
      {children}
    </button>
  );
}
