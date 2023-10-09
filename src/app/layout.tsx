import './globals.css';
import '@rainbow-me/rainbowkit/styles.css';

import type { Metadata } from 'next';
import Providers from './providers';

export const metadata: Metadata = {
  title: process.env.NEXT_PUBLIC_METADATA_TITLE,
  description: process.env.NEXT_PUBLIC_METADATA_DESCRIPTION,
};

const RootLayout = ({ children }: { children: React.ReactNode }) => (
  <html className="h-full bg-gray-900">
    <head>
      <link
        rel="stylesheet"
        href="https://rsms.me/inter/inter.css"
      />
    </head>
    <body className="h-full">
      <Providers>{children}</Providers>
    </body>
  </html>
);

export default RootLayout;
