import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { GameProvider } from '@/contexts/GameContext';
import { Header } from '@/components/layout/Header';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Mafia — Social Deduction Game',
  description: 'Play Mafia online with friends. Real-time multiplayer social deduction game.',
  icons: { icon: '/favicon.ico' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning className={inter.variable}>
      <body>
        <LanguageProvider>
          <GameProvider>
            <Header />
            <main className="min-h-screen pt-16 pb-8 px-4 bg-gradient-dark">
              {/* Subtle grid pattern */}
              <div
                className="fixed inset-0 pointer-events-none opacity-[0.015]"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                  backgroundSize: '40px 40px',
                }}
              />
              <div className="relative z-10 max-w-2xl mx-auto pt-8">
                {children}
              </div>
            </main>
          </GameProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
