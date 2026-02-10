import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Project RetroStar',
  description: 'Retro astrology web app prototype'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
