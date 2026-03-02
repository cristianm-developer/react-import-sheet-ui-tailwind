import { j as e } from "./jsx-runtime-u17CrQMm.js";
import { i as p, a as u } from "./TailwindImporterWorkflow-BkM1x-RP.js";
import "./iframe-dRwiVKRS.js";
import { l as g, L as r } from "./LoadSampleButton-Cfj4iJV9.js";
import "./preload-helper-PPVm8Dsz.js";
import "./samples-BUSgg_l3.js";
function h() {
  return e.jsxs("div", {
    className: "flex flex-wrap gap-2",
    children: [
      e.jsx(r, { sampleId: "needs-mapping", children: "Needs mapping" }),
      e.jsx(r, { sampleId: "extra-columns", children: "Extra columns" }),
      e.jsx(r, { sampleId: "missing-columns", children: "Missing columns" }),
      e.jsx(r, { sampleId: "invalid-data", children: "Invalid data" }),
      e.jsx(r, { sampleId: "valid-data", children: "Valid data" }),
      e.jsx(r, { sampleId: "many-rows", children: "Many rows" }),
      e.jsx(r, { sampleId: "empty-data", children: "Empty data" }),
    ],
  });
}
const R = {
    component: p,
    title: "Tailwind/TailwindImporterWorkflow",
    tags: ["autodocs"],
    parameters: {
      docs: {
        description: {
          component:
            "Main orchestrator for the sheet import flow. Renders the full workflow: idle (file picker) → mapping → process → result. Accepts theme (rounded, colors) and optional render slots for each phase.",
        },
      },
    },
    argTypes: {
      theme: {
        description:
          "Theme (rounded, colors) propagated to all Tailwind children",
        control: !1,
      },
      cellErrorPlacement: {
        control: "select",
        options: ["inline", "below", "none"],
        description:
          "Where to show validation error per cell in the result grid",
      },
    },
    decorators: [
      (m, i) =>
        e.jsx(u, {
          layout: g,
          engine: "auto",
          children: e.jsxs("div", {
            className: "space-y-4",
            children: [e.jsx(h, {}), e.jsx(m, { args: i.args })],
          }),
        }),
    ],
  },
  n = { args: { cellErrorPlacement: "inline" } },
  o = { args: { theme: { rounded: "none" }, cellErrorPlacement: "inline" } },
  a = { args: { theme: { rounded: "sm" }, cellErrorPlacement: "inline" } },
  s = { args: { theme: { rounded: "md" }, cellErrorPlacement: "inline" } },
  l = { args: { theme: { rounded: "lg" }, cellErrorPlacement: "inline" } },
  t = { args: { theme: { rounded: "xl" }, cellErrorPlacement: "inline" } },
  d = { args: { theme: { rounded: "full" }, cellErrorPlacement: "inline" } },
  c = {
    args: {
      theme: {
        rounded: "lg",
        colors: { primary: "bg-emerald-600 text-white hover:bg-emerald-700" },
      },
      cellErrorPlacement: "inline",
    },
    parameters: {
      docs: {
        description: {
          story: "Custom primary color (emerald) for buttons and accents.",
        },
      },
    },
  };
n.parameters = {
  ...n.parameters,
  docs: {
    ...n.parameters?.docs,
    source: {
      originalSource: `{
  args: {
    cellErrorPlacement: "inline"
  }
}`,
      ...n.parameters?.docs?.source,
    },
  },
};
o.parameters = {
  ...o.parameters,
  docs: {
    ...o.parameters?.docs,
    source: {
      originalSource: `{
  args: {
    theme: {
      rounded: "none"
    },
    cellErrorPlacement: "inline"
  }
}`,
      ...o.parameters?.docs?.source,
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
    theme: {
      rounded: "sm"
    },
    cellErrorPlacement: "inline"
  }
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
  args: {
    theme: {
      rounded: "md"
    },
    cellErrorPlacement: "inline"
  }
}`,
      ...s.parameters?.docs?.source,
    },
  },
};
l.parameters = {
  ...l.parameters,
  docs: {
    ...l.parameters?.docs,
    source: {
      originalSource: `{
  args: {
    theme: {
      rounded: "lg"
    },
    cellErrorPlacement: "inline"
  }
}`,
      ...l.parameters?.docs?.source,
    },
  },
};
t.parameters = {
  ...t.parameters,
  docs: {
    ...t.parameters?.docs,
    source: {
      originalSource: `{
  args: {
    theme: {
      rounded: "xl"
    },
    cellErrorPlacement: "inline"
  }
}`,
      ...t.parameters?.docs?.source,
    },
  },
};
d.parameters = {
  ...d.parameters,
  docs: {
    ...d.parameters?.docs,
    source: {
      originalSource: `{
  args: {
    theme: {
      rounded: "full"
    },
    cellErrorPlacement: "inline"
  }
}`,
      ...d.parameters?.docs?.source,
    },
  },
};
c.parameters = {
  ...c.parameters,
  docs: {
    ...c.parameters?.docs,
    source: {
      originalSource: `{
  args: {
    theme: {
      rounded: "lg",
      colors: {
        primary: "bg-emerald-600 text-white hover:bg-emerald-700"
      }
    },
    cellErrorPlacement: "inline"
  },
  parameters: {
    docs: {
      description: {
        story: "Custom primary color (emerald) for buttons and accents."
      }
    }
  }
}`,
      ...c.parameters?.docs?.source,
    },
  },
};
const j = [
  "Default",
  "RoundedNone",
  "RoundedSm",
  "RoundedMd",
  "RoundedLg",
  "RoundedXl",
  "RoundedFull",
  "ThemeCustomPrimary",
];
export {
  n as Default,
  d as RoundedFull,
  l as RoundedLg,
  s as RoundedMd,
  o as RoundedNone,
  a as RoundedSm,
  t as RoundedXl,
  c as ThemeCustomPrimary,
  j as __namedExportsOrder,
  R as default,
};
