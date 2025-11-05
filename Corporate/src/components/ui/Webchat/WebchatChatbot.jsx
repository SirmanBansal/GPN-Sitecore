'use client';

import { useEffect, useState } from 'react';
import { DirectLine } from 'botframework-directlinejs';
import dynamic from 'next/dynamic';
import config from '@/temp/config';

const ReactWebChat = dynamic(() => import('botframework-webchat').then((mod) => mod.default), {
  ssr: false,
});

const WebchatChatbot = (props) => {
  const { fields } = props || {};
  const apiKey = fields?.data?.item?.apikey?.jsonValue?.value ?? '';
  const showChatbot = fields?.data?.item?.showChatbot?.jsonValue?.value ?? false;
  const botheader = fields?.data?.item?.title?.jsonValue?.value ?? '';
  const subbotheader = fields?.data?.item?.subTitle?.jsonValue?.value ?? '';
  const openChatText = fields?.data?.item?.openChatText?.jsonValue?.value ?? '';
  const closeChatText = fields?.data?.item?.closeChatText?.jsonValue?.value ?? '';

  const [directLine, setDirectLine] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (showChatbot && apiKey) {
      setDirectLine(new DirectLine({ token: apiKey }));
    }
  }, [showChatbot, apiKey]);

  const handleCardAction = () => {
    return (next) => {
      return async ({ cardAction, getSignInUrl }) => {
        const { value } = cardAction;

        // Handle rating feedback
        if (value?.feedbackoutput !== undefined) {
          const rating = value.feedbackoutput === '0' ? 'positive' : 'negative';
          const dataLayer = window.dataLayer || [];
          dataLayer.push({
            event: 'chat_rating',
            eventCategory: 'Chat',
            eventAction: 'Rating',
            eventLabel: rating,
            pagePath: window.location.pathname,
            pageTitle: document.title,
          });
        }

        // Handle URL navigation
        if (value?.path) {
          const externalUrl = value.path.indexOf('http') > -1;
          if (externalUrl) {
            setTimeout(() => {
              window.open(decodeURIComponent(value.path), '_blank');
            }, 2000);
            return next({ cardAction, getSignInUrl });
          }
          setTimeout(() => {
            const language =
              document.cookie
                .split('; ')
                .find((row) => row.startsWith('GPN.Language='))
                ?.split('=')[1] || config.defaultLanguage;
            window.location.href = '/' + language + decodeURIComponent(value.path);
          }, 100);
          return next({ cardAction, getSignInUrl });
        }

        return next({ cardAction, getSignInUrl });
      };
    };
  };

  if (!showChatbot) {
    return null;
  }

  const styleOptions = {
    bubbleBorderWidth: 0,
    bubbleBorderRadius: 0,
  };

  return (
    <>
      {!isOpen && (
        <div className="webchat closed" id="openChatcontainer">
          <span className="nav-item navbar-icon">
            <span className="nav-link open-chat-icon" onClick={() => setIsOpen(true)}>
              <span className="sr-only">{openChatText}</span>
            </span>
          </span>
        </div>
      )}

      <div className="openChat webchat" style={{ display: isOpen ? '' : 'none' }}>
        <div className="webchat__header">
          <div>
            <span className="botheader">{botheader}</span>
            <p className="reply-time">
              <span>{subbotheader}</span>
            </p>
          </div>
        </div>
        {directLine && (
          <div>
            <ReactWebChat
              directLine={directLine}
              cardActionMiddleware={handleCardAction}
              styleOptions={styleOptions}
            />
          </div>
        )}

        <span className="nav-item navbar-icon close-chat" id="closeChatcontainer">
          <span className="nav-link close-chat-icon" onClick={() => setIsOpen(false)}>
            <span className="sr-only">{closeChatText}</span>
          </span>
        </span>
      </div>
    </>
  );
};

export default WebchatChatbot;
