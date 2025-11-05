import { Component, ReactNode } from "react";

// This is a declaration file to override the EditFrame component from sitecore-jss
declare module "@sitecore-jss/sitecore-jss-nextjs" {
  // Keep other exports from the module intact
  export * from "@sitecore-jss/sitecore-jss-nextjs";

  // Explicitly redefine the EditFrame component to simply render its children
  export class EditFrame extends Component<{
    title?: string;
    dataSource?: { itemId: string };
    buttons?: Array<any>;
    children: ReactNode;
  }> {
    render() {
      return this.props.children;
    }
  }
}
