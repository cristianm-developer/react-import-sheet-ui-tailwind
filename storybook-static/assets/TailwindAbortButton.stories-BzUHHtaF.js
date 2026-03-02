import { j as r } from "./jsx-runtime-u17CrQMm.js";
import {
  T as n,
  a as i,
  b as l,
  c,
} from "./TailwindImporterWorkflow-BkM1x-RP.js";
import "./iframe-dRwiVKRS.js";
import { l as p } from "./LoadSampleButton-Cfj4iJV9.js";
import { P as d } from "./PhaseGate-dEstgnbO.js";
import "./preload-helper-PPVm8Dsz.js";
import "./samples-BUSgg_l3.js";
const j = {
    component: n,
    title: "Tailwind/TailwindAbortButton",
    tags: ["autodocs"],
    parameters: {
      docs: {
        description: {
          component:
            "Button to cancel the import. Disabled when not in process phase. Shown during process. Import from main package or '@cristianm/react-import-sheet-ui-tailwind/components'.",
        },
      },
    },
    argTypes: {
      children: { description: "Button label", control: "text" },
      "aria-label": { description: "Accessible label", control: "text" },
    },
    decorators: [
      (s) =>
        r.jsx(i, {
          layout: p,
          engine: "auto",
          children: r.jsx(d, {
            children: r.jsxs("div", {
              className: "space-y-4",
              children: [
                r.jsx(l, {
                  children: (t) => {
                    const o = t.progressRef?.current?.globalPercent ?? 0;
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
                r.jsx(c, {
                  children: (t) =>
                    r.jsx("span", {
                      className: "text-sm text-gray-600",
                      children: t.status,
                    }),
                }),
                r.jsx(s, {}),
              ],
            }),
          }),
        }),
    ],
  },
  e = { args: { children: "Cancel", "aria-label": "Cancel import" } },
  a = {
    args: { children: "Stop import", "aria-label": "Stop import process" },
  };
e.parameters = {
  ...e.parameters,
  docs: {
    ...e.parameters?.docs,
    source: {
      originalSource: `{
  args: {
    children: "Cancel",
    "aria-label": "Cancel import"
  }
}`,
      ...e.parameters?.docs?.source,
    },
  },
};
a.parameters = {
  ...a.parameters,
  docs: {
    ...a.parameters?.docs,
    source: {
      originalSource: `{
  args: {
    children: "Stop import",
    "aria-label": "Stop import process"
  }
}`,
      ...a.parameters?.docs?.source,
    },
  },
};
const w = ["Default", "CustomLabel"];
export {
  a as CustomLabel,
  e as Default,
  w as __namedExportsOrder,
  j as default,
};
