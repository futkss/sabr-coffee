import type { Metadata } from 'next';
import { Cairo, Playfair_Display } from 'next/font/google';
import Link from 'next/link';
import { CartProvider } from './context/CartContext';
import { Toaster } from 'react-hot-toast';
import './globals.css';

const cairo = Cairo({ 
  subsets: ['arabic', 'latin'],
  weight: ['400', '600', '700'],
  variable: '--font-cairo',
  display: 'swap',
});

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
});

// إعدادات خاصة بتطبيق الجوال والـ PWA
export const metadata: Metadata = {
  title: 'SABR - Premium Mountain Coffee',
  description: 'تجربة قهوة مختصة أصيلة من جبل صبر - تعز',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'SABR',
  },
  formatDetection: {
    telephone: false,
  },
  manifest: '/manifest.json', // تأكد أن الملف موجود في مجلد public (سنقوم بإنشائه لاحقاً)
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.variable} ${playfair.variable} font-sans bg-brand-lightBeige text-brand-darkBrown antialiased`}>
        
        {/* تغليف التطبيق بالكامل بـ CartProvider لكي تعمل السلة */}
        <CartProvider>
          
          {/* شريط التنقل العلوي (Navbar) */}
          <nav className="fixed top-0 left-0 right-0 z-50 bg-white/60 backdrop-blur-md border-b border-white/40 shadow-sm px-6 py-4 flex justify-between items-center">
            <Link href="/" className="text-2xl font-serif font-bold text-brand-darkBrown tracking-wide hover:text-brand-gold transition-colors">
              SABR
            </Link>
            <div className="hidden md:flex gap-6 font-arabic text-brand-accent text-sm font-medium">
              <Link href="/menu" className="hover:text-brand-gold transition-colors">قائمة القهوة</Link>
              <Link href="/sabr" className="hover:text-brand-gold transition-colors">البن الصبري</Link>
              <Link href="/chat" className="hover:text-brand-gold transition-colors">الباريستا الذكي</Link>
              <Link href="/subscriptions" className="hover:text-brand-gold transition-colors">اشتراكات</Link>
            </div>
            <div className="flex gap-3">
              <Link href="/login" className="hidden sm:block bg-brand-darkBrown text-white px-4 py-1.5 rounded-full text-sm font-arabic hover:bg-brand-gold transition-colors">
                تسجيل الدخول
              </Link>
              <Link href="/quiz" className="bg-brand-gold text-white px-4 py-1.5 rounded-full text-sm font-arabic hover:bg-brand-darkBrown transition-colors shadow-md">
                اختبار الذوق
              </Link>
            </div>
          </nav>

          {/* مساحة فارغة أسفل الناف بار لكي لا تخفي المحتوى */}
          <div className="pt-20">
            {children}
          </div>

          {/* مكون الإشعارات العصرية (يظهر عند إضافة منتج للسلة) */}
          <Toaster position="top-center" reverseOrder={false} />

        </CartProvider>

      </body>
    </html>
  );
}