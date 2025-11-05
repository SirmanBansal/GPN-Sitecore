'use client';

import { useEffect } from 'react';
import { TarsChatbotType } from './TarsChatbot.types';

const TarsChatbot: React.FC<TarsChatbotType> = (props) => {
  const { fields } = props || {};
  const apiKey = fields?.apiKey?.value ?? '';
  const showChatbot = fields?.showChatbot?.value ?? false;

  useEffect(() => {
    if (!apiKey) return;

    if (!showChatbot) return;

    const loadScript = () => {
      if (document.getElementById('tars-widget-script')) return;

      const script = document.createElement('script');
      script.id = 'tars-widget-script';
      script.type = 'text/javascript';
      script.src = 'https://tars-file-upload.s3.amazonaws.com/bulb/js/widget.js';

      script.onload = () => {
        window.tarsSettings = {
          convid: apiKey,
          url_params: `full_path=${window.location.href}`,
        };
      };

      document.body.appendChild(script);
    };

    loadScript();

    return () => {
      const script = document.getElementById('tars-widget-script');
      if (script) {
        script.remove();
      }
    };
  }, [apiKey]);

  return (
    <>
      <div className="webchat closed" id="openChatcontainer" />
    </>
  );
};

export default TarsChatbot;
