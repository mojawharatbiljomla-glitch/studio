
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { CartProvider } from '@/context/cart-context';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { ThemeProvider } from '@/context/theme-provider';
import { SiteScripts } from '@/components/site-scripts';
import { defaultSiteSettings } from '@/lib/data';
import type { SiteSettings } from '@/lib/types';


// This function is commented out as it requires server-side data fetching
// which is not supported in this environment. We will rely on client-side
// updates for the title for now.
/*
export async function generateMetadata(): Promise<Metadata> {
  // In a real app, you would fetch these settings from a database or CMS
  let siteSettings: SiteSettings = defaultSiteSettings;

  // This is a placeholder for client-side localStorage logic.
  // In a real Next.js app, this logic would be different.
  if (typeof window !== 'undefined') {
    const storedSettings = localStorage.getItem('siteSettings');
    if (storedSettings) {
      try {
        siteSettings = { ...siteSettings, ...JSON.parse(storedSettings) };
      } catch (e) {
        console.error("Could not parse site settings for metadata");
      }
    }
  }
  
  const siteName = siteSettings.siteName || defaultSiteSettings.siteName;

  return {
    title: `${siteName} - تجارتك بالجملة تبدأ من هنا`,
    description: `منصة التجارة بالجملة الرائدة في المغرب. منتجات عالية الجودة بأسعار تنافسية.`,
  }
}
*/


export const metadata: Metadata = {
  title: 'JomlaPro - تجارتك بالجملة تبدأ من هنا',
  description: 'منصة التجارة بالجملة الرائدة في المغرب. منتجات عالية الجودة بأسعار تنافسية.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Almarai:wght@400;700&family=Amiri:wght@400;700&family=Cairo:wght@400;700&family=Changa:wght@400;700&family=El+Messiri:wght@400;700&family=IBM+Plex+Sans+Arabic:wght@400;700&family=Inter:wght@400;700&family=Lato:wght@400;700&family=Open+Sans:wght@400;700&family=Roboto:wght@400;700&family=Tajawal:wght@400;700&display=swap" rel="stylesheet" />
        <SiteScripts />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider>
          <CartProvider>
            <div className="flex min-h-screen flex-col">
              <Header />
              <main className="flex-grow">{children}</main>
              <Footer />
            </div>
            <Toaster />
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
