import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Providers } from '@/components/providers';

const inter = Inter({ subsets: ['latin', 'cyrillic'] });

export const metadata: Metadata = {
  title: 'Typing Speed Uz – Tez yozishni mashq qilish',
  description: "O'zbek, ingliz va kod matnlari bilan tez yozishni mashq qiling. Leaderboard, statistika va admin panel.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz">
      <body className={inter.className}>
        <Providers>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <footer className="border-t py-6 text-center text-sm text-muted-foreground">
              <p>Typing Speed Uz — qo'lda yozilgan, ochiq kodli loyiha.</p>
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  );
}
