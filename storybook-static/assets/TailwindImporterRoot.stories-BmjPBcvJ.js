import { j as o } from "./jsx-runtime-u17CrQMm.js";
import { a, i as n } from "./TailwindImporterWorkflow-BkM1x-RP.js";
import "./iframe-dRwiVKRS.js";
import "./preload-helper-PPVm8Dsz.js";
const i = {
    name: "Demo",
    version: "1",
    fields: {
      name: { name: "Name", valueType: "string" },
      email: { name: "Email", valueType: "string" },
      age: { name: "Age", valueType: "number" },
    },
  },
  p = {
    component: a,
    title: "Tailwind/TailwindImporterRoot",
    tags: ["autodocs"],
    parameters: {
      docs: {
        description: {
          component:
            "Minimal wrapper that provides ImporterProvider, LayoutProvider, and RootConfigProvider. Wraps RawImporterRoot with ImporterThemeProvider for theme propagation. Required parent for TailwindFilePicker and TailwindImporterWorkflow.",
        },
      },
    },
    argTypes: {
      layout: {
        description: "Sheet layout definition (fields, name, version)",
        control: !1,
      },
      theme: {
        description: "Theme (rounded, colors) propagated to Tailwind children",
        control: !1,
      },
    },
  },
  e = {
    args: { layout: i, engine: "auto" },
    render: (t) => o.jsx(a, { ...t, children: o.jsx(n, {}) }),
  },
  r = {
    args: {
      layout: i,
      engine: "auto",
      theme: {
        rounded: "xl",
        colors: { primary: "bg-violet-600 text-white hover:bg-violet-700" },
      },
    },
    render: (t) => o.jsx(a, { ...t, children: o.jsx(n, {}) }),
    parameters: {
      docs: {
        description: {
          story:
            "Root with custom theme (rounded xl, violet primary) passed to workflow.",
        },
      },
    },
  };
e.parameters = {
  ...e.parameters,
  docs: {
    ...e.parameters?.docs,
    source: {
      originalSource: `{
  args: {
    layout,
    engine: "auto"
  },
  render: args => <TailwindImporterRoot {...args}>\r
      <TailwindImporterWorkflow />\r
    </TailwindImporterRoot>
}`,
      ...e.parameters?.docs?.source,
    },
  },
};
r.parameters = {
  ...r.parameters,
  docs: {
    ...r.parameters?.docs,
    source: {
      originalSource: `{
  args: {
    layout,
    engine: "auto",
    theme: {
      rounded: "xl",
      colors: {
        primary: "bg-violet-600 text-white hover:bg-violet-700"
      }
    }
  },
  render: args => <TailwindImporterRoot {...args}>\r
      <TailwindImporterWorkflow />\r
    </TailwindImporterRoot>,
  parameters: {
    docs: {
      description: {
        story: "Root with custom theme (rounded xl, violet primary) passed to workflow."
      }
    }
  }
}`,
      ...r.parameters?.docs?.source,
    },
  },
};
const c = ["Default", "WithTheme"];
export { e as Default, r as WithTheme, c as __namedExportsOrder, p as default };
