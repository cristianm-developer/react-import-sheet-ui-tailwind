import { j as r } from "./jsx-runtime-u17CrQMm.js";
import {
  c as a,
  a as i,
  b as n,
  T as l,
} from "./TailwindImporterWorkflow-BkM1x-RP.js";
import "./iframe-dRwiVKRS.js";
import { l as c } from "./LoadSampleButton-Cfj4iJV9.js";
import { P as d } from "./PhaseGate-dEstgnbO.js";
import "./preload-helper-PPVm8Dsz.js";
import "./samples-BUSgg_l3.js";
const j = {
    component: a,
    title: "Tailwind/TailwindStatusIndicator",
    tags: ["autodocs"],
    parameters: {
      docs: {
        description: {
          component:
            "Shows current import status (loading, parsing, validating, etc.). Use during process phase. Import from main package or '@cristianm/react-import-sheet-ui-tailwind/components'.",
        },
      },
    },
    decorators: [
      (t) =>
        r.jsx(i, {
          layout: c,
          engine: "auto",
          children: r.jsx(d, {
            children: r.jsxs("div", {
              className: "space-y-4",
              children: [
                r.jsx(n, {
                  children: (s) => {
                    const o = s.progressRef?.current?.globalPercent ?? 0;
                    return r.jsx("div", {
                      className: "h-2 bg-gray-200 rounded-full overflow-hidden",
                      children: r.jsx("div", {
                        className:
                          "h-full bg-blue-600 transition-all duration-300",
                        style: { width: `${o}%` },
                      }),
                    });
                  },
                }),
                r.jsx(t, {}),
                r.jsx(l, {}),
              ],
            }),
          }),
        }),
    ],
  },
  e = {
    render: () =>
      r.jsx(a, {
        children: (t) =>
          r.jsxs("span", {
            className: "text-sm text-gray-600",
            children: [
              "Status: ",
              t.status,
              t.errorDetail
                ? ` — ${t.errorDetail.message ?? t.errorDetail.code}`
                : "",
            ],
          }),
      }),
  };
e.parameters = {
  ...e.parameters,
  docs: {
    ...e.parameters?.docs,
    source: {
      originalSource: `{
  render: () => <TailwindStatusIndicator>\r
      {state => <span className="text-sm text-gray-600">\r
          Status: {state.status}\r
          {state.errorDetail ? \` — \${state.errorDetail.message ?? state.errorDetail.code}\` : ""}\r
        </span>}\r
    </TailwindStatusIndicator>
}`,
      ...e.parameters?.docs?.source,
    },
  },
};
const w = ["Default"];
export { e as Default, w as __namedExportsOrder, j as default };
