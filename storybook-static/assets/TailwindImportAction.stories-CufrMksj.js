import { j as e } from "./jsx-runtime-u17CrQMm.js";
import {
  e as t,
  a as l,
  f as d,
  g as p,
  h as m,
  u as c,
  R as u,
} from "./TailwindImporterWorkflow-BkM1x-RP.js";
import "./iframe-dRwiVKRS.js";
import { l as h } from "./LoadSampleButton-Cfj4iJV9.js";
import { M as g } from "./PhaseGate-dEstgnbO.js";
import "./preload-helper-PPVm8Dsz.js";
import "./samples-BUSgg_l3.js";
function x() {
  const i = c(),
    o = i.colors?.primary ?? "bg-blue-600 text-white hover:bg-blue-700",
    n = u[i.rounded ?? "lg"];
  return e.jsx(t, {
    children: (r) =>
      e.jsx("button", {
        type: "button",
        disabled: r.disabled,
        onClick: r.runImport,
        "aria-label": "Run import",
        className: `px-4 py-2 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${o} ${n}`,
        children: "Import",
      }),
  });
}
const v = {
    component: t,
    title: "Tailwind/TailwindImportAction",
    tags: ["autodocs"],
    parameters: {
      docs: {
        description: {
          component:
            "Wrapper for the import action button. Use the render prop to render a button with disabled and runImport. Must be in mapping phase. Import from main package or '@cristianm/react-import-sheet-ui-tailwind/components'.",
        },
      },
    },
    decorators: [
      (i) =>
        e.jsx(l, {
          layout: h,
          engine: "auto",
          children: e.jsx(g, {
            children: e.jsxs("div", {
              className: "space-y-4",
              children: [
                e.jsx(d, {
                  children: (o) =>
                    o.rows.map((n) =>
                      e.jsx(
                        p,
                        {
                          rowContext: n,
                          children: (r) =>
                            e.jsxs(e.Fragment, {
                              children: [
                                e.jsx("span", {
                                  className:
                                    "flex-1 min-w-0 truncate font-medium text-gray-900",
                                  children: r.headerOriginal,
                                }),
                                e.jsx(m, {
                                  columnContext: {
                                    fileHeader: n.headerOriginal,
                                    columnIndex: n.columnIndex,
                                  },
                                  children: (a) =>
                                    a.suggestedFieldId != null
                                      ? e.jsxs("span", {
                                          children: [
                                            a.suggestedFieldLabel,
                                            " (",
                                            a.matchScore,
                                            "%)",
                                          ],
                                        })
                                      : null,
                                }),
                                e.jsxs("select", {
                                  value: r.value ?? "",
                                  onChange: (a) => r.onChange(a.target.value),
                                  "aria-label": `Map ${r.headerOriginal}`,
                                  className:
                                    "min-w-[140px] px-3 py-2 border border-gray-300 rounded-lg bg-white",
                                  children: [
                                    e.jsx("option", {
                                      value: "",
                                      children: "—",
                                    }),
                                    r.options.map((a) =>
                                      e.jsx(
                                        "option",
                                        {
                                          value: a.id,
                                          disabled: a.disabled,
                                          children: a.label,
                                        },
                                        a.id
                                      )
                                    ),
                                  ],
                                }),
                              ],
                            }),
                        },
                        n.columnIndex
                      )
                    ),
                }),
                e.jsx(i, {}),
              ],
            }),
          }),
        }),
    ],
  },
  s = { render: () => e.jsx(x, {}) };
s.parameters = {
  ...s.parameters,
  docs: {
    ...s.parameters?.docs,
    source: {
      originalSource: `{
  render: () => <ImportButton />
}`,
      ...s.parameters?.docs?.source,
    },
  },
};
const M = ["Default"];
export { s as Default, M as __namedExportsOrder, v as default };
