import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Jobandu – Recruitment Agency',
  description: 'Your trusted recruitment partner for warehouse, production, and transport jobs.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>{children}</body>
    </html>
  );
}
