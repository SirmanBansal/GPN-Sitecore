import { ComponentParams, ComponentRendering } from '@sitecore-jss/sitecore-jss-nextjs';
interface Fields {
  apiKey: {
    value: string;
  };
  showChatbot: {
    value: boolean;
  };
}

export interface TarsChatbotType {
  rendering: ComponentRendering & { params: ComponentParams };
  params: ComponentParams;
  fields: Fields;
}
