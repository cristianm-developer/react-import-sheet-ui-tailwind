import { useContext, useEffect } from "react";
import {
  RootConfigContext,
  useConvert,
  useImporterStatus,
} from "@cristianm/react-import-sheet-ui-raw";

/**
 * Triggers headless convert() automatically when a file is processed.
 *
 * Needed for custom workflows built from individual components/hooks, because
 * mapping view exists only when convertResult is set (convert() must be called).
 */
export function useAutoConvert() {
  const rootConfig = useContext(RootConfigContext);
  const { status } = useImporterStatus();
  const { convert, convertResult, convertedSheet } = useConvert();

  useEffect(() => {
    if (convertedSheet != null) return;
    if (convertResult != null) return;
    // convert() is a no-op until rawData+layout exist.
    convert({ fuzzyHeaders: rootConfig?.fuzzyMatch ?? true });
  }, [convert, convertResult, convertedSheet, rootConfig?.fuzzyMatch, status]);
}
