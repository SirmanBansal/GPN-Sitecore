import type { Preview } from "@storybook/react";
import "../../../Head/Corporate/src/styles/global.scss";
import { withVidyard } from '@decorators/withVidyard';
import { withModalProvider } from '@decorators/withModalProvider';
import "../src/styles/globals.css";
import { I18nProviderDecorator } from "@decorators/I18nProviderDecorator";

export const decorators = [withVidyard, withModalProvider, I18nProviderDecorator];

// Custom breakpoints based on the project's grid breakpoints
const customViewports = {
  sm: {
    name: "Small",
    styles: {
      width: "390px",
      height: "100%",
    },
    type: "mobile",
  },
  md: {
    name: "Medium",
    styles: {
      width: "768px",
      height: "100%",
    },
    type: "tablet",
  },
  lg: {
    name: "Large",
    styles: {
      width: "1366px",
      height: "100%",
    },
    type: "desktop",
  },
};

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    viewport: {
      viewports: customViewports,
      defaultViewport: "lg",
    },
    layout: "fullscreen", // remove padding on canvas
  },
};

export default preview;
