import type { Meta, StoryObj } from "@storybook/react";
import { CSV_SAMPLES } from "../_fixtures/samples";

function downloadCsv(filename: string, csv: string) {
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function SamplesList() {
  return (
    <div className="max-w-3xl space-y-4 p-4">
      <h2 className="text-lg font-semibold">CSV Samples</h2>
      <p className="text-sm text-gray-600">
        Download these CSVs and upload them in the FilePicker to test mapping,
        extras, missing columns, validation errors, pagination, and empty data.
      </p>
      <div className="space-y-3">
        {Object.values(CSV_SAMPLES).map((s) => (
          <div key={s.id} className="rounded-lg border border-gray-200 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="font-medium">{s.title}</div>
                <div className="text-xs text-gray-500">{s.filename}</div>
              </div>
              <button
                type="button"
                onClick={() => downloadCsv(s.filename, s.csv)}
                className="px-3 py-1.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
              >
                Download
              </button>
            </div>
            <p className="mt-2 text-sm text-gray-700">{s.description}</p>
            <details className="mt-2">
              <summary className="cursor-pointer text-sm text-gray-600">
                Preview
              </summary>
              <pre className="mt-2 overflow-auto rounded bg-gray-50 p-2 text-xs">
                {s.csv.split("\n").slice(0, 8).join("\n")}
                {s.csv.split("\n").length > 8 ? "\n..." : ""}
              </pre>
            </details>
          </div>
        ))}
      </div>
    </div>
  );
}

const meta: Meta<typeof SamplesList> = {
  component: SamplesList,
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
};

export default meta;

type Story = StoryObj<typeof SamplesList>;

export const Default: Story = {};
