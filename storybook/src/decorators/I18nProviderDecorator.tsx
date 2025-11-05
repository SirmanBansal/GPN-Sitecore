import React from "react";
import { I18nProvider } from "next-localization";
import type { Decorator } from "@storybook/react";

const mockDictionary = {
  Request: "Request",
  Submit: "Submit",
  Close: "Close",
  // Add any other translations used in components
};

export const I18nProviderDecorator: Decorator = (Story) => {
  return (
    <I18nProvider lngDict={mockDictionary} locale="en">
      <Story />
    </I18nProvider>
  );
};
