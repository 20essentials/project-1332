import { type Metadata } from 'next';
import './globals.css';
import { inter } from '@/lib/fonts';
import { Background } from '@/components/Background';
import { Toaster } from 'sonner';

export const metadata: Metadata = {
  title: 'Server Actions',
  description: 'Proving Server Actions',
  icons: {
    icon: '/assets/favicon.png'
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' className={inter.className}>
      <body>
        <Background />
        {children}
        <Toaster richColors expand={true} />
      </body>
    </html>
  );
}
