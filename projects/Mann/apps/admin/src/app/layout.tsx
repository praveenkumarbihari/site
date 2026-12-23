import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mann Admin',
  description: 'Mann platform administration',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
