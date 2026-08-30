import type { Metadata } from 'next';
import './globals.css';
import { FamilyProvider } from '@/context/FamilyContext';

export const metadata: Metadata = {
  title: 'Keluarga Besar [Nama Trah / Kakek] - Silsilah & Arsip Trah',
  description: 'Merekam jejak silsilah, merawat memori leluhur, & menjaga simpul silaturahmi antar-generasi.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className="min-h-screen flex flex-col antialiased selection:bg-amber-200 selection:text-amber-900">
        <FamilyProvider>
          {children}
        </FamilyProvider>
      </body>
    </html>
  );
}
