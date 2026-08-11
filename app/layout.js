import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { SITE } from '@/lib/site';

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'G2P — سوق البطاقات والخدمات الرقمية',
    template: '%s | G2P',
  },
  description: SITE.description,
  keywords: [
    'G2P',
    'بطاقات رقمية',
    'شحن ألعاب',
    'بلايستيشن',
    'اكسبوكس',
    'ستيم',
    'العراق',
    'محفظة رقمية',
  ],
  applicationName: 'G2P',
  openGraph: {
    type: 'website',
    locale: 'ar_IQ',
    siteName: 'G2P',
    title: 'G2P — PLAY MORE. PAY LESS.',
    description: SITE.description,
    url: SITE.url,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'G2P — PLAY MORE. PAY LESS.',
    description: SITE.description,
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: '#08080B',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        {/* أيقونة التبويب: نفس شكل الشعار بلا ملف إضافي */}
        <link
          rel="icon"
          href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%230C0C10'/%3E%3Ctext x='16' y='22' font-family='Arial,sans-serif' font-size='15' font-weight='bold' fill='%23FF6A00' text-anchor='middle'%3EG2P%3C/text%3E%3C/svg%3E"
        />
      </head>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
