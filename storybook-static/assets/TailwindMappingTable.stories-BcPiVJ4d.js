import { j as e } from "./jsx-runtime-u17CrQMm.js";
import {
  f as o,
  g as l,
  h as s,
  a as d,
} from "./TailwindImporterWorkflow-BkM1x-RP.js";
import "./iframe-dRwiVKRS.js";
import { l as p } from "./LoadSampleButton-Cfj4iJV9.js";
import { M as g } from "./PhaseGate-dEstgnbO.js";
import "./preload-helper-PPVm8Dsz.js";
import "./samples-BUSgg_l3.js";
const f = {
    component: o,
    title: "Tailwind/TailwindMappingTable",
    tags: ["autodocs"],
    parameters: {
      docs: {
        description: {
          component:
            "Styled mapping table for column-to-field mapping. Use with TailwindMappingRow and TailwindMappingSuggest. Must be inside TailwindImporterRoot when view is 'mapping'. Import from main package or '@cristianm/react-import-sheet-ui-tailwind/components'.",
        },
      },
    },
    decorators: [
      (t) =>
        e.jsx(d, {
          layout: p,
          engine: "auto",
          children: e.jsx(g, { children: e.jsx(t, {}) }),
        }),
    ],
  },
  i = {
    render: () =>
      e.jsx(o, {
        children: (t) =>
          t.rows.map((r) =>
            e.jsx(
              l,
              {
                rowContext: r,
                children: (a) =>
                  e.jsxs(e.Fragment, {
                    children: [
                      e.jsx("span", {
                        className:
                          "flex-1 min-w-0 truncate font-medium text-gray-900",
                        children: a.headerOriginal,
                      }),
                      e.jsx(s, {
                        columnContext: {
                          fileHeader: r.headerOriginal,
                          columnIndex: r.columnIndex,
                        },
                        children: (n) =>
                          n.suggestedFieldId != null
                            ? e.jsxs("span", {
                                children: [
                                  n.suggestedFieldLabel,
                                  " (",
                                  n.matchScore,
                                  "%)",
                                ],
                              })
                            : null,
                      }),
                      e.jsxs("select", {
                        value: a.value ?? "",
                        onChange: (n) => a.onChange(n.target.value),
                        "aria-label": `Map ${a.headerOriginal}`,
                        className:
                          "min-w-[140px] px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
                        children: [
                          e.jsx("option", { value: "", children: "—" }),
                          a.options.map((n) =>
                            e.jsx(
                              "option",
                              {
                                value: n.id,
                                disabled: n.disabled,
                                children: n.label,
                              },
                              n.id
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
                      </span> : null}\r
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
const T = ["Default"];
export { i as Default, T as __namedExportsOrder, f as default };
