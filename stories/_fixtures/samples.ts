export type SampleId =
  | "needs-mapping"
  | "extra-columns"
  | "missing-columns"
  | "invalid-data"
  | "valid-data"
  | "empty-data"
  | "many-rows"
  | "wrong-types";

export interface CsvSample {
  id: SampleId;
  filename: string;
  title: string;
  description: string;
  csv: string;
}

function makeManyRows(count: number) {
  const header = "name,email,age,country";
  const rows = Array.from({ length: count }, (_, i) => {
    const n = i + 1;
    const age = 18 + (n % 50);
    const country = n % 3 === 0 ? "US" : n % 3 === 1 ? "ES" : "AR";
    return `User ${n},user${n}@example.com,${age},${country}`;
  });
  return `${header}\n${rows.join("\n")}`;
}

export const CSV_SAMPLES: Record<SampleId, CsvSample> = {
  "needs-mapping": {
    id: "needs-mapping",
    filename: "needs-mapping.csv",
    title: "Needs mapping (headers mismatch)",
    description:
      "Headers do not match layout keys, so it should enter the mapping stage (convertResult). Also contains an extra column.",
    csv: `Full Name,E-mail,Years,Extra Column
John Doe,JOHN@EXAMPLE.COM,30,something
Jane Doe,jane@example.com,17,extra`,
  },
  "extra-columns": {
    id: "extra-columns",
    filename: "extra-columns.csv",
    title: "Extra columns (ignored)",
    description:
      "Has extra columns not present in layout. Convert should still succeed; extra columns are ignored by headless.",
    csv: `name,email,age,country,extra1,extra2
John,john@example.com,30,US,foo,bar
Jane,jane@example.com,25,ES,baz,qux`,
  },
  "missing-columns": {
    id: "missing-columns",
    filename: "missing-columns.csv",
    title: "Missing required columns",
    description:
      "Missing required 'email' column (and country). Convert should produce mismatches / layoutError and stay in mapping (or error if configured).",
    csv: `name,age
John,30
Jane,25`,
  },
  "invalid-data": {
    id: "invalid-data",
    filename: "invalid-data.csv",
    title: "Invalid data (validation errors)",
    description:
      "Rows contain invalid emails, too-short names, out-of-range ages. Use this to test validators + error badges.",
    csv: `name,email,age,country
J,not-an-email,10,US
,john@example.com,-5,ES
Valid Name,valid@example.com,200,AR`,
  },
  "wrong-types": {
    id: "wrong-types",
    filename: "wrong-types.csv",
    title: "Wrong types (sanitizer/validator interaction)",
    description:
      "Age contains non-numeric content; number sanitizer will attempt to coerce; validators should catch out-of-range / invalid values.",
    csv: `name,email,age,country
John,john@example.com,abc,US
Jane,jane@example.com,42 years,ES`,
  },
  "valid-data": {
    id: "valid-data",
    filename: "valid-data.csv",
    title: "Valid data (no errors)",
    description:
      "All data should pass sanitizers, validators and transforms (e.g. trim, lowercasing, rounding).",
    csv: `name,email,age,country
  John Doe  ,JOHN@EXAMPLE.COM,30.2,US
Jane Doe,jane@example.com,25.7,ES`,
  },
  "empty-data": {
    id: "empty-data",
    filename: "empty-data.csv",
    title: "Empty data (headers only)",
    description: "CSV has headers but no rows.",
    csv: `name,email,age,country`,
  },
  "many-rows": {
    id: "many-rows",
    filename: "many-rows.csv",
    title: "Many rows (pagination)",
    description:
      "Large CSV to test pagination and performance. Should land on result stage with multiple pages.",
    csv: makeManyRows(250),
  },
};
