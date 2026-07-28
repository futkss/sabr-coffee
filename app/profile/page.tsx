'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';

export default function ProfilePage() {
  // هذه البيانات سُمّيت مؤقتاً للعرض (لاحقاً ستأتي من قاعدة البيانات)
  const [userData, setUserData] = useState({
    name: 'محمد اليمني',
    points: 450,
    email: 'mohammed@sabr.com'
  });

  const redeemPoints = () => {
    if (userData.points >= 100) {
      setUserData(prev => ({ ...prev, points: prev.points - 100 }));
      alert('🎉 تم استبدال 100 نقطة بنجاح! لقد حصلت على خصم 10 ريال في طلبك القادم.');
    } else {
      alert('عذراً، رصيد نقاطك الحالي لا يكفي للاستبدال. استمر في طلب القهوة لتجميع المزيد!');
    }
  };

  return (
    <div className="min-h-screen bg-brand-lightBeige pt-24 pb-12 px-6 flex justify-center">
      <div className="w-full max-w-2xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/70 backdrop-blur-xl border border-white/40 rounded-3xl p-8 md:p-10 shadow-2xl"
        >
          <div className="flex items-center gap-4 mb-8 border-b border-brand-beige/50 pb-6">
            <div className="w-16 h-16 bg-brand-gold/20 rounded-full flex items-center justify-center text-3xl text-brand-gold">👤</div>
            <div>
              <h1 className="text-2xl font-bold text-brand-darkBrown font-arabic">{userData.name}</h1>
              <p className="text-brand-accent font-arabic text-sm">{userData.email}</p>
            </div>
          </div>

          <h2 className="text-xl font-arabic font-bold text-brand-darkBrown mb-4 text-center">محفظة نقاط الولاء</h2>
          
          <div className="bg-gradient-to-br from-brand-darkBrown to-brand-accent rounded-2xl p-6 text-center mb-6 shadow-lg text-white">
            <p className="font-arabic text-brand-gold text-sm mb-1">رصيدك الحالي من النقاط</p>
            <span className="block text-5xl font-bold font-serif mb-2">{userData.points}</span>
            <p className="text-xs opacity-80 font-arabic">كل 100 نقطة = خصم 10 ريال على طلبك القادم</p>
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={redeemPoints}
            className="w-full bg-brand-gold text-white font-arabic font-bold py-4 rounded-xl shadow-lg hover:shadow-brand-gold/50 transition-all duration-300 mb-4"
          >
            استبدل 100 نقطة (خصم 10 ريال)
          </motion.button>

          <div className="text-center text-sm text-brand-accent font-arabic">
             قم بطلب القهوة المختصة من قائمتنا لتراكم المزيد من النقاط!
          </div>
        </motion.div>

        <div className="text-center mt-8">
            <Link href="/" className="text-brand-accent font-arabic hover:text-brand-gold transition-colors underline decoration-1 underline-offset-4">
                العودة للصفحة الرئيسية
            </Link>
        </div>
      </div>
    </div>
  );
}