import { j as e } from "./jsx-runtime-u17CrQMm.js";
import {
  h as o,
  f as s,
  g as l,
  a as d,
} from "./TailwindImporterWorkflow-BkM1x-RP.js";
import "./iframe-dRwiVKRS.js";
import { l as p } from "./LoadSampleButton-Cfj4iJV9.js";
import { M as g } from "./PhaseGate-dEstgnbO.js";
import "./preload-helper-PPVm8Dsz.js";
import "./samples-BUSgg_l3.js";
const f = {
    component: o,
    title: "Tailwind/TailwindMappingSuggest",
    tags: ["autodocs"],
    parameters: {
      docs: {
        description: {
          component:
            "Badge showing fuzzy match suggestion (e.g. 'Email (90%)'). Use inside TailwindMappingRow when fuzzyMatch is enabled. Import from main package or '@cristianm/react-import-sheet-ui-tailwind/components'.",
        },
      },
    },
    decorators: [
      (t) =>
        e.jsx(d, {
          layout: p,
          engine: "auto",
          fuzzyMatch: !0,
          children: e.jsx(g, { children: e.jsx(t, {}) }),
        }),
    ],
  },
  i = {
    render: () =>
      e.jsx(s, {
        children: (t) =>
          t.rows.map((r) =>
            e.jsx(
              l,
              {
                rowContext: r,
                children: (n) =>
                  e.jsxs(e.Fragment, {
                    children: [
                      e.jsx("span", {
                        className:
                          "flex-1 min-w-0 truncate font-medium text-gray-900",
                        children: n.headerOriginal,
                      }),
                      e.jsx(o, {
                        columnContext: {
                          fileHeader: r.headerOriginal,
                          columnIndex: r.columnIndex,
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
                            : e.jsx("span", {
                                className: "text-gray-400",
                                children: "—",
                              }),
                      }),
                      e.jsxs("select", {
                        value: n.value ?? "",
                        onChange: (a) => n.onChange(a.target.value),
                        "aria-label": `Map ${n.headerOriginal}`,
                        className:
                          "min-w-[140px] px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
                        children: [
                          e.jsx("option", { value: "", children: "—" }),
                          n.options.map((a) =>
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
              r.columnIndex
            )
          ),
      }),
  };
i.parameters = {
  ...i.parameters,
  docs: {
    ...i.parameters?.docs,
    source: {
      originalSource: `{
  render: () => <TailwindMappingTable>\r
      {state => state.rows.map(rowContext => <TailwindMappingRow key={rowContext.columnIndex} rowContext={rowContext}>\r
            {rowState => <>\r
                <span className="flex-1 min-w-0 truncate font-medium text-gray-900">\r
                  {rowState.headerOriginal}\r
                </span>\r
                <TailwindMappingSuggest columnContext={{
          fileHeader: rowContext.headerOriginal,
          columnIndex: rowContext.columnIndex
        }}>\r
                  {suggestState => suggestState.suggestedFieldId != null ? <span>\r
                        {suggestState.suggestedFieldLabel} (\r
                        {suggestState.matchScore}%)\r
                      </span> : <span className="text-gray-400">—</span>}\r
                </TailwindMappingSuggest>\r
                <select value={rowState.value ?? ""} onChange={e => rowState.onChange(e.target.value)} aria-label={\`Map \${rowState.headerOriginal}\`} className="min-w-[140px] px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">\r
                  <option value="">—</option>\r
                  {rowState.options.map(opt => <option key={opt.id} value={opt.id} disabled={opt.disabled}>\r
                      {opt.label}\r
                    </option>)}\r
                </select>\r
              </>}\r
          </TailwindMappingRow>)}\r
    </TailwindMappingTable>
}`,
      ...i.parameters?.docs?.source,
    },
  },
};
const M = ["Default"];
export { i as Default, M as __namedExportsOrder, f as default };
