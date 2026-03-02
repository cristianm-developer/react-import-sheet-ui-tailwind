export const layout = {
  name: "Demo",
  version: "1",
  fields: {
    name: {
      name: "Name",
      valueType: "string",
      sanitizers: ["trim", "string:spaces"],
      validators: [
        "required",
        { name: "string:minLength", params: { minLength: 2 } },
      ],
      transformations: ["toUpperCase"],
    },
    email: {
      name: "Email",
      valueType: "string",
      sanitizers: ["trim", "string:minusculas"],
      validators: ["required", "string:email"],
      transformations: ["toLowerCase"],
    },
    age: {
      name: "Age",
      valueType: "number",
      sanitizers: ["float"],
      validators: [
        "required",
        { name: "number:min", params: { min: 18 } },
        { name: "number:max", params: { max: 120 } },
      ],
      transformations: [{ name: "numberRound", params: { mode: "round" } }],
    },
    country: {
      name: "Country",
      valueType: "string",
      sanitizers: ["trim", "string:mayusculas"],
      validators: [{ name: "string:maxLength", params: { maxLength: 2 } }],
      required: false,
    },
  },
} as const;
