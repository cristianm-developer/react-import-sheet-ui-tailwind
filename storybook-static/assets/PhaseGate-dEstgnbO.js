import { j as e } from "./jsx-runtime-u17CrQMm.js";
import { j as i } from "./TailwindImporterWorkflow-BkM1x-RP.js";
import "./iframe-dRwiVKRS.js";
import { L as t } from "./LoadSampleButton-Cfj4iJV9.js";
function n({ children: r, fallback: s }) {
  const { view: a } = i();
  return a === "mapping"
    ? e.jsx(e.Fragment, { children: r })
    : a === "idle"
      ? e.jsxs("div", {
          className: "space-y-4",
          children: [
            e.jsx("p", {
              className: "text-sm text-gray-600",
              children: "Load a sample file to see the mapping components.",
            }),
            s ?? e.jsx(t, { sampleId: "needs-mapping" }),
          ],
        })
      : a === "process"
        ? e.jsx("p", {
            className: "text-sm text-gray-600",
            children: "Processing... (mapping will appear shortly)",
          })
        : a === "result" || a === "error"
          ? e.jsxs("div", {
              className: "space-y-4",
              children: [
                e.jsx("p", {
                  className: "text-sm text-gray-600",
                  children: "Load another file to see the mapping phase again.",
                }),
                e.jsx(t, {
                  sampleId: "needs-mapping",
                  children: "Load sample file again",
                }),
              ],
            })
          : e.jsx(e.Fragment, {
              children: s ?? e.jsx(t, { sampleId: "needs-mapping" }),
            });
}
function p({ children: r, fallback: s }) {
  const { view: a } = i();
  return a === "process"
    ? e.jsx(e.Fragment, { children: r })
    : a === "idle" || a === "mapping"
      ? e.jsxs("div", {
          className: "space-y-4",
          children: [
            e.jsx("p", {
              className: "text-sm text-gray-600",
              children:
                "Load a file and run import to see the process phase. (Process may be brief with small files.)",
            }),
            s ?? e.jsx(t, { sampleId: "valid-data" }),
          ],
        })
      : e.jsxs("div", {
          className: "space-y-4",
          children: [
            e.jsx("p", {
              className: "text-sm text-gray-600",
              children:
                "Load another file and run import to see the process phase again.",
            }),
            s ??
              e.jsx(t, {
                sampleId: "valid-data",
                children: "Load sample file again",
              }),
          ],
        });
}
n.__docgenInfo = {
  description: "",
  methods: [],
  displayName: "MappingPhaseGate",
  props: {
    children: {
      required: !0,
      tsType: { name: "ReactReactNode", raw: "React.ReactNode" },
      description: "",
    },
    fallback: {
      required: !1,
      tsType: { name: "ReactReactNode", raw: "React.ReactNode" },
      description: "",
    },
  },
};
p.__docgenInfo = {
  description: "",
  methods: [],
  displayName: "ProcessPhaseGate",
  props: {
    children: {
      required: !0,
      tsType: { name: "ReactReactNode", raw: "React.ReactNode" },
      description: "",
    },
    fallback: {
      required: !1,
      tsType: { name: "ReactReactNode", raw: "React.ReactNode" },
      description: "",
    },
  },
};
export { n as M, p as P };
