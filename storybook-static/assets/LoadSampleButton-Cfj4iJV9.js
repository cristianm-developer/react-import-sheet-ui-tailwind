import { j as l } from "./jsx-runtime-u17CrQMm.js";
import { k as o } from "./TailwindImporterWorkflow-BkM1x-RP.js";
import "./iframe-dRwiVKRS.js";
import { C as u } from "./samples-BUSgg_l3.js";
const f = {
  name: "Demo",
  version: "1",
  fields: {
    name: {
      name: "Name",
      valueType: "string",
      sanitizers: ["trim", "string:spaces"],
      validators: [
        "required",
        { name: "string:minLength", params: { minLength: 2 } },
      ],
      transformations: ["toUpperCase"],
    },
    email: {
      name: "Email",
      valueType: "string",
      sanitizers: ["trim", "string:minusculas"],
      validators: ["required", "string:email"],
      transformations: ["toLowerCase"],
    },
    age: {
      name: "Age",
      valueType: "number",
      sanitizers: ["float"],
      validators: [
        "required",
        { name: "number:min", params: { min: 18 } },
        { name: "number:max", params: { max: 120 } },
      ],
      transformations: [{ name: "numberRound", params: { mode: "round" } }],
    },
    country: {
      name: "Country",
      valueType: "string",
      sanitizers: ["trim", "string:mayusculas"],
      validators: [{ name: "string:maxLength", params: { maxLength: 2 } }],
      required: !1,
    },
  },
};
function d({
  children: a = "Load sample file",
  onLoaded: n,
  sampleId: t = "needs-mapping",
}) {
  const { processFile: s } = o(),
    e = u[t],
    i = () => {
      const r = new Blob([e.csv], { type: "text/csv" }),
        m = new File([r], e.filename, { type: "text/csv" });
      (s(m), n?.());
    };
  return l.jsx("button", {
    type: "button",
    onClick: i,
    className:
      "px-4 py-2 font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700",
    children: a,
  });
}
d.__docgenInfo = {
  description: "",
  methods: [],
  displayName: "LoadSampleButton",
  props: {
    children: {
      required: !1,
      tsType: { name: "ReactReactNode", raw: "React.ReactNode" },
      description: "",
      defaultValue: { value: '"Load sample file"', computed: !1 },
    },
    onLoaded: {
      required: !1,
      tsType: {
        name: "signature",
        type: "function",
        raw: "() => void",
        signature: { arguments: [], return: { name: "void" } },
      },
      description: "",
    },
    sampleId: {
      required: !1,
      tsType: {
        name: "union",
        raw: `| "needs-mapping"
| "extra-columns"
| "missing-columns"
| "invalid-data"
| "valid-data"
| "empty-data"
| "many-rows"
| "wrong-types"`,
        elements: [
          { name: "literal", value: '"needs-mapping"' },
          { name: "literal", value: '"extra-columns"' },
          { name: "literal", value: '"missing-columns"' },
          { name: "literal", value: '"invalid-data"' },
          { name: "literal", value: '"valid-data"' },
          { name: "literal", value: '"empty-data"' },
          { name: "literal", value: '"many-rows"' },
          { name: "literal", value: '"wrong-types"' },
        ],
      },
      description: "",
      defaultValue: { value: '"needs-mapping"', computed: !1 },
    },
  },
};
export { d as L, f as l };
