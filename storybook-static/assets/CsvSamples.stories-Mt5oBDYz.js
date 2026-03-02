import { j as e } from "./jsx-runtime-u17CrQMm.js";
import { C as l } from "./samples-BUSgg_l3.js";
function i(s, r) {
  const n = new Blob([r], { type: "text/csv" }),
    o = URL.createObjectURL(n),
    t = document.createElement("a");
  ((t.href = o),
    (t.download = s),
    document.body.appendChild(t),
    t.click(),
    t.remove(),
    URL.revokeObjectURL(o));
}
function c() {
  return e.jsxs("div", {
    className: "max-w-3xl space-y-4 p-4",
    children: [
      e.jsx("h2", {
        className: "text-lg font-semibold",
        children: "CSV Samples",
      }),
      e.jsx("p", {
        className: "text-sm text-gray-600",
        children:
          "Download these CSVs and upload them in the FilePicker to test mapping, extras, missing columns, validation errors, pagination, and empty data.",
      }),
      e.jsx("div", {
        className: "space-y-3",
        children: Object.values(l).map((s) =>
          e.jsxs(
            "div",
            {
              className: "rounded-lg border border-gray-200 p-3",
              children: [
                e.jsxs("div", {
                  className:
                    "flex flex-wrap items-center justify-between gap-2",
                  children: [
                    e.jsxs("div", {
                      children: [
                        e.jsx("div", {
                          className: "font-medium",
                          children: s.title,
                        }),
                        e.jsx("div", {
                          className: "text-xs text-gray-500",
                          children: s.filename,
                        }),
                      ],
                    }),
                    e.jsx("button", {
                      type: "button",
                      onClick: () => i(s.filename, s.csv),
                      className:
                        "px-3 py-1.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700",
                      children: "Download",
                    }),
                  ],
                }),
                e.jsx("p", {
                  className: "mt-2 text-sm text-gray-700",
                  children: s.description,
                }),
                e.jsxs("details", {
                  className: "mt-2",
                  children: [
                    e.jsx("summary", {
                      className: "cursor-pointer text-sm text-gray-600",
                      children: "Preview",
                    }),
                    e.jsxs("pre", {
                      className:
                        "mt-2 overflow-auto rounded bg-gray-50 p-2 text-xs",
                      children: [
                        s.csv
                          .split(
                            `
`
                          )
                          .slice(0, 8).join(`
`),
                        s.csv.split(`
`).length > 8
                          ? `
...`
                          : "",
                      ],
                    }),
                  ],
                }),
              ],
            },
            s.id
          )
        ),
      }),
    ],
  });
}
const p = {
    component: c,
    title: "Samples/CSV Samples",
    tags: ["autodocs"],
    parameters: {
      docs: {
        description: {
          component:
            "Downloadable CSV samples to test all workflow scenarios (extras, missing columns, validation errors, pagination, empty data).",
        },
      },
    },
  },
  a = {};
a.parameters = {
  ...a.parameters,
  docs: {
    ...a.parameters?.docs,
    source: { originalSource: "{}", ...a.parameters?.docs?.source },
  },
};
const x = ["Default"];
export { a as Default, x as __namedExportsOrder, p as default };
