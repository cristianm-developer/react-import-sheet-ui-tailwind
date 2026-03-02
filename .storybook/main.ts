import path from "path";
import { fileURLToPath } from "url";
import type { StorybookConfig } from "@storybook/react-vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const config: StorybookConfig = {
  stories: [
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
    "../stories/**/*.stories.@(js|jsx|mjs|ts|tsx)",
  ],
  addons: [],
  framework: "@storybook/react-vite",
  viteFinal: async (config) => {
    config.resolve = config.resolve ?? {};
    const srcDir = path.resolve(__dirname, "../src");
    config.resolve.alias = {
      ...config.resolve.alias,
      "@cristianm/react-import-sheet-ui-tailwind": srcDir,
      "@cristianm/react-import-sheet-ui-tailwind/components": path.join(
        srcDir,
        "components"
      ),
      "@cristianm/react-import-sheet-ui-tailwind/hooks": path.join(
        srcDir,
        "hooks"
      ),
      "@cristianm/react-import-sheet-ui-tailwind/shared": path.join(
        srcDir,
        "shared"
      ),
    };
    return config;
  },
};
export default config;
