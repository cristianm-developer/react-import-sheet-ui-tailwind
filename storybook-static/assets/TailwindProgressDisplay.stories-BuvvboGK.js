import { j as r } from "./jsx-runtime-u17CrQMm.js";
import {
  b as a,
  c as n,
  T as o,
  a as i,
} from "./TailwindImporterWorkflow-BkM1x-RP.js";
import "./iframe-dRwiVKRS.js";
import { l } from "./LoadSampleButton-Cfj4iJV9.js";
import { P as d } from "./PhaseGate-dEstgnbO.js";
import "./preload-helper-PPVm8Dsz.js";
import "./samples-BUSgg_l3.js";
const x = {
    component: a,
    title: "Tailwind/TailwindProgressDisplay",
    tags: ["autodocs"],
    parameters: {
      docs: {
        description: {
          component:
            "Styled progress bar container. Use the render prop with progressRef to read progress and render a bar. Shown during process phase. Import from main package or '@cristianm/react-import-sheet-ui-tailwind/components'.",
        },
      },
    },
    decorators: [
      (e) =>
        r.jsx(i, {
          layout: l,
          engine: "auto",
          children: r.jsx(d, { children: r.jsx(e, {}) }),
        }),
    ],
  },
  s = {
    render: () =>
      r.jsxs("div", {
        className: "space-y-4",
        children: [
          r.jsx(a, {
            children: (e) => {
              const t = e.progressRef?.current?.globalPercent ?? 0;
              return r.jsx("div", {
                className: "h-2 bg-gray-200 rounded-full overflow-hidden",
                children: r.jsx("div", {
                  className: "h-full bg-blue-600 transition-all duration-300",
                  style: { width: `${t}%` },
                }),
              });
            },
          }),
          r.jsx(n, {
            children: (e) =>
              r.jsx("span", {
                className: "text-sm text-gray-600",
                children: e.status,
              }),
          }),
          r.jsx(o, {}),
        ],
      }),
  };
s.parameters = {
  ...s.parameters,
  docs: {
    ...s.parameters?.docs,
    source: {
      originalSource: `{
  render: () => <div className="space-y-4">\r
      <TailwindProgressDisplay>\r
        {state => {
        const percent = state.progressRef?.current?.globalPercent ?? 0;
        return <div className="h-2 bg-gray-200 rounded-full overflow-hidden">\r
              <div className="h-full bg-blue-600 transition-all duration-300" style={{
            width: \`\${percent}%\`
          }} />\r
            </div>;
      }}\r
      </TailwindProgressDisplay>\r
      <TailwindStatusIndicator>\r
        {state => <span className="text-sm text-gray-600">{state.status}</span>}\r
      </TailwindStatusIndicator>\r
      <TailwindAbortButton />\r
    </div>
}`,
      ...s.parameters?.docs?.source,
    },
  },
};
const f = ["Default"];
export { s as Default, f as __namedExportsOrder, x as default };
