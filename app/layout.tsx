import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Zakwan | Frontend & Web3 Developer',
  description: 'A premium portfolio for a frontend and Web3 developer with modern UI and professional presentation.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
