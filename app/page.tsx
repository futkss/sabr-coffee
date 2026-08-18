'use client';
import { useSession, signOut } from "next-auth/react";
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Home() {
  const { data: session, status } = useSession();
  const isAuthenticated = status === 'authenticated';

  return (
    <main className="min-h-screen flex flex-col items-center p-6 bg-gradient-to-b from-brand-lightBeige to-brand-cream">
      <motion.div className="glass-effect p-12 max-w-2xl text-center shadow-2xl mb-12">
        <h1 className="text-5xl font-serif text-brand-darkBrown mb-4">SABR</h1>
        <p className="text-brand-accent font-arabic text-lg leading-relaxed mb-8">
          {isAuthenticated ? `مرحباً ${session.user?.name || 'عميلنا العزيز'}` : 'مرحباً بك في تجربة القهوة المختصة'}
        </p>
        <div className="flex gap-4 justify-center">
          {isAuthenticated ? (
            <button onClick={() => signOut()} className="bg-red-500 text-white px-6 py-2 rounded-full hover:bg-red-700">تسجيل خروج</button>
          ) : (
            <Link href="/login"><span className="bg-brand-darkBrown text-white px-6 py-2 rounded-full cursor-pointer">تسجيل الدخول</span></Link>
          )}
          {isAuthenticated && (
            <Link href="/menu"><span className="border-2 border-brand-gold text-brand-gold px-6 py-2 rounded-full cursor-pointer">قائمة القهوة</span></Link>
          )}
        </div>
      </motion.div>

      {/* الخدمات الحصرية تظهر فقط للمسجلين */}
      {isAuthenticated && (
        <div className="w-full max-w-5xl">
          <h3 className="text-xl font-arabic font-bold text-brand-darkBrown text-center mb-6">خدماتك الحصرية</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <Link href="/chat"><div className="bg-white/60 p-4 rounded-2xl text-center hover:shadow-xl cursor-pointer transition-shadow">☕ الباريستا الذكي</div></Link>
            <Link href="/tracking"><div className="bg-white/60 p-4 rounded-2xl text-center hover:shadow-xl cursor-pointer transition-shadow">📦 تتبع الطلب</div></Link>
            <Link href="/profile"><div className="bg-white/60 p-4 rounded-2xl text-center hover:shadow-xl cursor-pointer transition-shadow">⭐ نقاط الولاء</div></Link>
            <Link href="/subscriptions"><div className="bg-white/60 p-4 rounded-2xl text-center hover:shadow-xl cursor-pointer transition-shadow">🔄 اشتراكات</div></Link>
            <Link href="/sabr"><div className="bg-white/60 p-4 rounded-2xl text-center hover:shadow-xl cursor-pointer transition-shadow">🏔️ البن الصبري</div></Link>
            <Link href="/quiz"><div className="bg-white/60 p-4 rounded-2xl text-center hover:shadow-xl cursor-pointer transition-shadow">🧠 اختبار الذوق</div></Link>
          </div>
        </div>
      )}
    </main>
  );
}