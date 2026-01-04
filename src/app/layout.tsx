import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { Manrope, Playfair_Display } from 'next/font/google';
import { FirebaseClientProvider } from '@/firebase';
import { ThemeProvider } from '@/hooks/use-theme';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair-display',
});

export const metadata: Metadata = {
  title: 'RecipeApp',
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
        <ThemeProvider>
          <FirebaseClientProvider>
            <div className="bg-background">
                <main className="relative mx-auto flex min-h-screen w-full max-w-md flex-col overflow-hidden bg-transparent">
                  {children}
                </main>
            </div>
            <Toaster />
          </FirebaseClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
