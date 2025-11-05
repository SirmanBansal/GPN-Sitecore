import React, { useEffect } from 'react';
import { Decorator } from '@storybook/react';

export const withVidyard: Decorator = (Story) => {
  useEffect(() => {
    // Create and inject Vidyard script
    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.async = true;
    script.src = 'https://play.vidyard.com/embed/v4.js';
    
    // Only add the script if it hasn't been added already
    if (!document.querySelector('script[src="https://play.vidyard.com/embed/v4.js"]')) {
      document.head.appendChild(script);
    }

    return () => {
      // Cleanup if needed
      const existingScript = document.querySelector('script[src="https://play.vidyard.com/embed/v4.js"]');
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, []);

  return <Story />;
}; 