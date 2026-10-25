import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'سامانه فرم معاینات شغلی و شنوایی‌سنجی دانیال استیل',
  description: 'سامانه صدور و چاپ فرم رسمی ۶ صفحه‌ای معاینات سلامت شغلی وزارت بهداشت و نظریه نهایی طب کار منطبق با استاندارد برگه A4',
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'سامانه فرم معاینات شغلی و شنوایی‌سنجی دانیال استیل',
    description: 'سامانه صدور و چاپ فرم رسمی ۶ صفحه‌ای معاینات سلامت شغلی وزارت بهداشت و نظریه نهایی طب کار منطبق با استاندارد برگه A4',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'سامانه فرم معاینات شغلی و شنوایی‌سنجی دانیال استیل',
    description: 'سامانه صدور و چاپ فرم رسمی ۶ صفحه‌ای معاینات سلامت شغلی وزارت بهداشت و نظریه نهایی طب کار منطبق با استاندارد برگه A4',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="fa" dir="rtl">
      <body suppressHydrationWarning className="bg-slate-100 text-slate-900 antialiased selection:bg-blue-100">
        {children}
      </body>
    </html>
  );
}
