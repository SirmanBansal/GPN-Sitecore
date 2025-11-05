import { Html, Head, Main, NextScript } from 'next/document';
import { VWOScript } from 'vwo-smartcode-nextjs';

export default function Document() {
  return (
    <Html>
      <Head>
        <VWOScript accountId={process.env.VWO_ACCOUNT_ID || '299067'} />
        {/* For testing Purpose we are adding static value we will update once testing done */}
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
