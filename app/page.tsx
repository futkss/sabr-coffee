'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';

// بيانات بطاقات الوصول السريع
const quickLinks = [
  { title: 'قائمة الأسعار', icon: '☕', href: '/menu', color: 'bg-brand-gold/10' },
  { title: 'باريستا صبر الذكي', icon: '🤖', href: '/chat', color: 'bg-brand-darkBrown/10' },
  { title: 'تتبع الطلب', icon: '📦', href: '/tracking', color: 'bg-brand-cream/10' },
  { title: 'اختبار الذوق', icon: '🧠', href: '/quiz', color: 'bg-brand-gold/10' },
  { title: 'البن الصبري', icon: '🏔️', href: '/sabr', color: 'bg-brand-beige/10' },
  { title: 'اشتراكات دورية', icon: '🔄', href: '/subscriptions', color: 'bg-brand-darkBrown/10' },
  { title: 'نقاط الولاء', icon: '⭐', href: '/profile', color: 'bg-brand-gold/10' },
];

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center p-6 bg-gradient-to-b from-brand-lightBeige to-brand-cream">
      
      {/* بطاقة الترحيب الرئيسية */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }} 
        animate={{ opacity: 1, scale: 1 }} 
        className="glass-effect p-12 max-w-2xl text-center shadow-2xl mb-12"
      >
        <h1 className="text-5xl font-serif font-bold text-brand-darkBrown mb-4">
          SABR
        </h1>
        <h2 className="text-3xl font-arabic text-brand-gold mb-6">
          قهوة صبر الجبلية
        </h2>
        <p className="text-brand-accent font-arabic text-lg leading-relaxed mb-8">
          مرحباً بك في تجربة القهوة المختصة الأصيلة. استكشف خدماتنا من خلال الخيارات أدناه.
        </p>
        
        {/* الأزرار بعد إصلاحها باستخدام Link */}
        <div className="flex gap-4 justify-center">
          <Link href="/login">
            <span className="bg-brand-darkBrown text-white px-6 py-2 rounded-full hover:bg-brand-gold transition-colors cursor-pointer shadow-md block">
              تسجيل الدخول
            </span>
          </Link>
          <Link href="/menu">
            <span className="border-2 border-brand-gold text-brand-gold px-6 py-2 rounded-full hover:bg-brand-gold hover:text-white transition-colors cursor-pointer block">
              قائمة القهوة
            </span>
          </Link>
        </div>
      </motion.div>

      {/* شبكة الوصول السريع الجديدة */}
      <div className="w-full max-w-5xl">
        <h3 className="text-xl font-arabic font-bold text-brand-darkBrown text-center mb-6">خدماتنا السريعة</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickLinks.map((link, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <Link href={link.href}>
                <div className="bg-white/60 backdrop-blur-sm hover:bg-white hover:shadow-xl transition-all duration-300 p-6 rounded-2xl border border-white/40 text-center cursor-pointer group h-full flex flex-col items-center justify-center">
                  <div className={`text-3xl mb-2 ${link.color} p-3 rounded-full transition-transform group-hover:scale-110`}>
                    {link.icon}
                  </div>
                  <span className="font-arabic text-brand-darkBrown text-sm font-medium group-hover:text-brand-gold transition-colors">
                    {link.title}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}