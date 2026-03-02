function r(a) {
  const n = "name,email,age,country",
    t = Array.from({ length: a }, (l, o) => {
      const e = o + 1,
        i = 18 + (e % 50),
        s = e % 3 === 0 ? "US" : e % 3 === 1 ? "ES" : "AR";
      return `User ${e},user${e}@example.com,${i},${s}`;
    });
  return `${n}
${t.join(`
`)}`;
}
const m = {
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
    csv: "name,email,age,country",
  },
  "many-rows": {
    id: "many-rows",
    filename: "many-rows.csv",
    title: "Many rows (pagination)",
    description:
      "Large CSV to test pagination and performance. Should land on result stage with multiple pages.",
    csv: r(250),
  },
};
export { m as C };
