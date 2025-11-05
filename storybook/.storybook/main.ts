import type { StorybookConfig } from "@storybook/nextjs";
import path from "path";

const config: StorybookConfig = {
  stories: [
    "../src/stories/DigitalBuildGuide.stories.tsx",
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
  ],
  addons: [
    "@storybook/addon-links",
    "@storybook/addon-essentials",
    "@storybook/addon-interactions",
    "@storybook/addon-a11y",
    "@storybook/addon-viewport",
    "@chromatic-com/storybook",
    {
      name: "@storybook/addon-styling",
    },
  ],
  framework: {
    name: "@storybook/nextjs",
    options: {},
  },
  webpackFinal: async (config) => {
    if (!config.resolve) {
      config.resolve = { alias: {}, modules: [] };
    }

    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      "@": path.resolve(__dirname, "../../Corporate/src"),
      "@components": path.resolve(__dirname, "../../Corporate/src/components"),
      "@styles": path.resolve(__dirname, "../../Corporate/src/styles"),
      "@themes": path.resolve(__dirname, "../../Corporate/src/styles/themes"),
      lib: path.resolve(__dirname, "../../Corporate/src/lib"),
      temp: path.resolve(__dirname, "../../Corporate/src/temp"),
      constants: path.resolve(__dirname, "../../Corporate/src/constants"),
      core: path.resolve(__dirname, "../../Corporate/src/core"),
      utils: path.resolve(__dirname, "../../Corporate/src/utils"),
      hooks: path.resolve(__dirname, "../../Corporate/src/hooks"),
      pages: path.resolve(__dirname, "../../Corporate/src/pages"),
      assets: path.resolve(__dirname, "../../Corporate/src/assets"),
      "@storybook-options": path.resolve(__dirname, "./globalOptions"),
      "@storybook-utils": path.resolve(__dirname, "../src/utils"),
      "@utils": path.resolve(__dirname, "../src/utils"),
      "@sitecore-jss/sitecore-jss-nextjs": path.resolve(
        __dirname,
        "../src/mocks/sitecore-jss-nextjs.tsx"
      ),
      "@decorators": path.resolve(__dirname, "../src/decorators"),
      "next/head": path.resolve(__dirname, "../src/mocks/next-head.tsx"),
    };

    config.resolve.modules = [
      ...(config.resolve.modules || []),
      path.resolve(__dirname, "../../Corporate/src"),
      path.resolve(__dirname, "../../Corporate/node_modules"),
      path.resolve(__dirname, "../src"),
    ];

    return config;
  },
  staticDirs: ["../public"], // Ensure it points to the 'public' folder
};

export default config;
