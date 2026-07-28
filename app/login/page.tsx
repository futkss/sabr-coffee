'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen bg-brand-lightBeige flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }} 
        animate={{ opacity: 1, scale: 1 }} 
        className="bg-white/60 backdrop-blur-xl border border-white/40 rounded-3xl p-10 w-full max-w-md shadow-2xl"
      >
        <div className="text-center mb-8">
          <h1 className="text-4xl font-serif text-brand-darkBrown font-bold">SABR</h1>
          <p className="font-arabic text-brand-gold text-lg mt-1">
            {isLogin ? 'تسجيل الدخول إلى حسابك' : 'انضم إلينا الآن'}
          </p>
        </div>
        
        <div className="space-y-5">
          <div>
            <label className="block text-brand-accent font-arabic text-sm mb-1">رقم الهاتف أو البريد الإلكتروني</label>
            <input 
              type="text" 
              className="w-full bg-white/70 border border-brand-beige rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-brand-gold placeholder:text-brand-accent/50 font-arabic text-brand-darkBrown shadow-sm" 
              placeholder="أدخل بياناتك هنا..." 
            />
          </div>
          <div>
            <label className="block text-brand-accent font-arabic text-sm mb-1">كلمة المرور</label>
            <input 
              type="password" 
              className="w-full bg-white/70 border border-brand-beige rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-brand-gold placeholder:text-brand-accent/50 font-arabic text-brand-darkBrown shadow-sm" 
              placeholder="••••••••" 
            />
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }} 
            whileTap={{ scale: 0.98 }}
            className="w-full bg-brand-gold text-white font-arabic font-bold py-4 rounded-xl shadow-lg hover:shadow-brand-gold/50 transition-all duration-300 mt-2"
          >
            {isLogin ? 'دخول' : 'إنشاء حساب'}
          </motion.button>

          <div className="flex justify-between items-center text-sm font-arabic text-brand-accent pt-2">
            <button 
              onClick={() => setIsLogin(!isLogin)} 
              className="hover:text-brand-gold transition-colors underline decoration-1 underline-offset-2"
            >
              {isLogin ? 'ليس لديك حساب؟ سجل الآن' : 'لديك حساب؟ سجل دخول'}
            </button>
            <Link href="/" className="hover:text-brand-gold transition-colors">العودة للصفحة الرئيسية</Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}