import React, { useEffect, useState } from "react";
import { Decorator } from "@storybook/react";

export const withTrustpilot: Decorator = (Story, context) => {
  const [trustpilotLoaded, setTrustpilotLoaded] = useState(false);

  useEffect(() => {
    // Create and inject Trustpilot script
    const script = document.createElement("script");
    script.type = "text/javascript";
    script.async = true;
    script.src =
      "//widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js";

    // Only add the script if it hasn't been added already
    if (
      !document.querySelector(
        'script[src="//widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js"]'
      )
    ) {
      document.head.appendChild(script);
      
      script.onload = () => {
        setTrustpilotLoaded(true);
      };
    } else {
      setTrustpilotLoaded(true);
    }

    return () => {
      // Cleanup if needed
      const existingScript = document.querySelector(
        'script[src="//widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js"]'
      );
      if (existingScript) {
        existingScript.remove();
      }
      setTrustpilotLoaded(false);
    };
  }, []);

  // Re-initialize Trustpilot widgets when parameters change
  useEffect(() => {
    if (trustpilotLoaded && window.Trustpilot) {
      // Force Trustpilot to re-evaluate widgets after render
      setTimeout(() => {
        if (window.Trustpilot && window.Trustpilot.loadFromElement) {
          const widgets = document.querySelectorAll('.trustpilot-widget');
          widgets.forEach(widget => {
            window?.Trustpilot?.loadFromElement(widget);
          });
        }
      }, 100);
    }
  }, [trustpilotLoaded, context.args]);

  return <Story />;
};
