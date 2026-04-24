import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Expert Network - Client Portal',
  description: 'Connect with top experts for your business needs',
  viewport: {
    width: 'device-width',
    initialScale: 1,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
