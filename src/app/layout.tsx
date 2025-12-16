import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { Manrope, Playfair_Display } from 'next/font/google';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair-display',
});

export const metadata: Metadata = {
  title: 'FurniShop',
  description: 'Find the Best Furniture.',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${playfairDisplay.variable} font-body antialiased`}>
        <div className="bg-gradient-to-br from-green-50 via-white to-white">
            <main className="relative mx-auto flex min-h-screen w-full max-w-md flex-col overflow-hidden bg-transparent">
              {children}
            </main>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
