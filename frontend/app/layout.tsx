import type { Metadata } from 'next';
import { Layout } from '@/components/Layout';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'Opportunity Radar - AI Stock Signals',
  description: 'AI-powered opportunity detection and portfolio intelligence for Indian stock market',
  keywords: ['stocks', 'NSE', 'trading', 'AI', 'signals', 'portfolio'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
