import React from "react";
import { ModalProvider } from "@components/ui/Modal/ModalProvider";

export const withModalProvider = (Story: React.ComponentType) => {
  return (
    <ModalProvider>
      <Story />
    </ModalProvider>
  );
};
