import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import { ThemeProvider } from './components/ThemeProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'CharityLotto DAO',
  description: 'Win Big, Give Back: Your Fair & Transparent Charitable Lottery',
  keywords: ['lottery', 'charity', 'DAO', 'blockchain', 'Base', 'Web3'],
  authors: [{ name: 'CharityLotto DAO Team' }],
  openGraph: {
    title: 'CharityLotto DAO',
    description: 'Win Big, Give Back: Your Fair & Transparent Charitable Lottery',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CharityLotto DAO',
    description: 'Win Big, Give Back: Your Fair & Transparent Charitable Lottery',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeProvider>
          <Providers>
            <div className="min-h-screen bg-bg">
              {children}
            </div>
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
