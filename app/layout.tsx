'use client';

import { Cairo, Playfair_Display } from 'next/font/google';
import Link from 'next/link';
import { CartProvider } from './context/CartContext';
import { Toaster } from 'react-hot-toast';
import { SessionProvider, useSession } from "next-auth/react"; // استيراد useSession
import { useCart } from './context/CartContext'; // استيراد السلة
import './globals.css';

const cairo = Cairo({ subsets: ['arabic', 'latin'], variable: '--font-cairo', display: 'swap' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap' });

// مكون الناف بار الداخلي (لفصل السياقات)
function NavbarContent() {
  const { items } = useCart(); // جلب المنتجات من السلة
  const { data: session } = useSession(); // جلب حالة المستخدم
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0); // حساب العدد الإجمالي

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/60 backdrop-blur-md border-b border-white/40 shadow-sm px-6 py-4 flex justify-between items-center">
      <Link href="/" className="text-2xl font-serif font-bold text-brand-darkBrown tracking-wide hover:text-brand-gold transition-colors">
        SABR
      </Link>
      
      <div className="flex items-center gap-4">
        {/* زر السلة */}
        <Link href="/cart" className="relative group">
          <div className="p-2 rounded-full hover:bg-brand-gold/10 transition-colors">
            <span className="text-2xl">🛒</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-gold text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-pulse">
                {cartCount}
              </span>
            )}
          </div>
        </Link>

        {/* زر تسجيل الدخول / الخروج */}
        {!session ? (
          <Link href="/login" className="bg-brand-darkBrown text-white px-4 py-1.5 rounded-full text-sm font-arabic hover:bg-brand-gold transition-colors">
            تسجيل الدخول
          </Link>
        ) : (
          <span className="text-brand-accent font-arabic text-sm hidden md:block">
            مرحباً، {session.user?.name || 'عميل'}
          </span>
        )}
      </div>
    </nav>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.variable} ${playfair.variable} font-sans bg-brand-lightBeige text-brand-darkBrown antialiased`}>
        <SessionProvider>
          <CartProvider>
            <NavbarContent /> {/* استبدلنا الناف بار الثابت بهذا المكون */}
            <div className="pt-20">{children}</div>
            <Toaster position="top-center" reverseOrder={false} />
          </CartProvider>
        </SessionProvider>
      </body>
    </html>
  );
}