import React, { ReactNode } from "react";
import { StoryFn, StoryContext } from "@storybook/react";

// Mock the EditFrame component from Sitecore
// This file will be imported before the real EditFrame in Storybook
// The import path should match exactly what's used in the component

// Create a mock component to replace EditFrame
interface MockEditFrameProps {
  children: ReactNode;
}

const MockEditFrame: React.FC<MockEditFrameProps> = ({ children }) => {
  return <>{children}</>;
};

// Override the EditFrame in the global space to use our mock
// This is a hacky way to replace the component without modifying imports
if (typeof window !== "undefined") {
  // @ts-expect-error - Adding custom property to window
  window.MockSitecoreEditFrame = MockEditFrame;

  // Ensure we have the right context for EditFrame
  // @ts-expect-error - Adding custom property to window
  window.sitecoreContext = {
    pageEditing: false,
  };

  // When the real EditFrame tries to access this
  // @ts-expect-error - Adding custom property to window
  window.EditFrameHelper = {
    getEditFrameData: () => ({
      buttons: [],
      openModal: () => {},
      submitForm: () => {},
      updateField: () => {},
    }),
  };
}

// Create a decorator that will provide the mock context
export const withSitecoreMock = (Story: StoryFn, context: StoryContext) => {
  return <Story {...context} />;
};

// Export a dummy component so this file is treated as a module
export const SitecoreEditFrameMock: React.FC = () => null;
