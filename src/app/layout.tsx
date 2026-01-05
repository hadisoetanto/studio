import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { Manrope, Playfair_Display } from 'next/font/google';
import { FirebaseClientProvider } from '@/firebase';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair-display',
});

export const metadata: Metadata = {
  title: 'dishbin',
  description: 'Find the Best Recipes.',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body 
        className={`${manrope.variable} ${playfairDisplay.variable} font-body antialiased`}
      >
        <FirebaseClientProvider>
          <div className="bg-background">
              <main className="relative mx-auto flex min-h-screen w-full max-w-md flex-col overflow-hidden bg-transparent">
                <div className="flex-grow">{children}</div>
                <footer className="w-full p-4 text-center text-xs text-muted-foreground">
                  DishBin v1.01.2026
                </footer>
              </main>
          </div>
          <Toaster />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
