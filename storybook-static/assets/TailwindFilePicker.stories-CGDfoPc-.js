import { j as e } from "./jsx-runtime-u17CrQMm.js";
import { d as t, a as n } from "./TailwindImporterWorkflow-BkM1x-RP.js";
import "./iframe-dRwiVKRS.js";
import "./preload-helper-PPVm8Dsz.js";
const o = {
    name: "Demo",
    version: "1",
    fields: {
      name: { name: "Name", valueType: "string" },
      email: { name: "Email", valueType: "string" },
      age: { name: "Age", valueType: "number" },
    },
  },
  c = {
    component: t,
    title: "Tailwind/TailwindFilePicker",
    tags: ["autodocs"],
    parameters: {
      docs: {
        description: {
          component:
            "Styled file picker for sheet/Excel/CSV upload. Must be used inside TailwindImporterRoot or RawImporterRoot with layout. Uses render prop to customize content.",
        },
      },
    },
    argTypes: {
      children: {
        description: "Render prop: (state) => ReactNode",
        control: !1,
      },
    },
    decorators: [
      (r) => e.jsx(n, { layout: o, engine: "auto", children: e.jsx(r, {}) }),
    ],
  },
  a = {
    render: () =>
      e.jsx(t, {
        children: (r) =>
          e.jsx("span", {
            className: "text-gray-600",
            children: r.isDragging
              ? "Drop file here"
              : "Click or drop file here",
          }),
      }),
  },
  s = {
    render: () =>
      e.jsx(t, {
        children: (r) =>
          e.jsxs("div", {
            className: "space-y-2",
            children: [
              e.jsx("p", {
                className: "font-medium text-gray-900",
                children: r.isDragging
                  ? "Release to upload"
                  : "Upload your spreadsheet",
              }),
              e.jsx("p", {
                className: "text-sm text-gray-500",
                children: "Supports CSV, XLS, XLSX",
              }),
            ],
          }),
      }),
    parameters: {
      docs: { description: { story: "Custom content via render prop." } },
    },
  };
a.parameters = {
  ...a.parameters,
  docs: {
    ...a.parameters?.docs,
    source: {
      originalSource: `{
  render: () => <TailwindFilePicker>\r
      {state => <span className="text-gray-600">\r
          {state.isDragging ? "Drop file here" : "Click or drop file here"}\r
        </span>}\r
    </TailwindFilePicker>
}`,
      ...a.parameters?.docs?.source,
    },
  },
};
s.parameters = {
  ...s.parameters,
  docs: {
    ...s.parameters?.docs,
    source: {
      originalSource: `{
  render: () => <TailwindFilePicker>\r
      {state => <div className="space-y-2">\r
          <p className="font-medium text-gray-900">\r
            {state.isDragging ? "Release to upload" : "Upload your spreadsheet"}\r
          </p>\r
          <p className="text-sm text-gray-500">\r
            Supports CSV, XLS, XLSX\r
          </p>\r
        </div>}\r
    </TailwindFilePicker>,
  parameters: {
    docs: {
      description: {
        story: "Custom content via render prop."
      }
    }
  }
}`,
      ...s.parameters?.docs?.source,
    },
  },
};
const m = ["Default", "WithCustomContent"];
export {
  a as Default,
  s as WithCustomContent,
  m as __namedExportsOrder,
  c as default,
};
