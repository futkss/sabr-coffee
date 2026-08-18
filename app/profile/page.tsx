'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useSession } from 'next-auth/react';

export default function ProfilePage() {
  const { data: session } = useSession();
  const [points, setPoints] = useState(0);
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  // جلب النقاط عند تحميل الصفحة
  useEffect(() => {
    if (session?.user?.email) {
      fetch('/api/user/points')
        .then((res) => res.json())
        .then((data) => {
          if (data.points !== undefined) setPoints(data.points);
        })
        .catch((err) => console.error('خطأ في جلب النقاط:', err));
    }
  }, [session]);

  const redeemCode = async () => {
    if (!code.trim()) return setMessage('يرجى إدخال الكود الخاص بك.');
    setIsLoading(true);
    setMessage('');
    try {
      const res = await fetch('/api/redeem-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: code.trim() }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setPoints(data.newTotal);
        setMessage(`✅ تم إضافة ${data.addedPoints} نقطة بنجاح! الرصيد الحالي: ${data.newTotal}`);
        setCode('');
      } else {
        setMessage(data.message || 'الكود غير صالح أو منتهي الصلاحية.');
      }
    } catch {
      setMessage('حدث خطأ في الاتصال بالخادم.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-lightBeige pt-24 pb-12 px-6 flex justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl bg-white/70 backdrop-blur-xl border border-white/40 rounded-3xl p-8 md:p-10 shadow-2xl"
      >
        <div className="flex items-center gap-4 mb-8 border-b border-brand-beige/50 pb-6">
          <div className="w-16 h-16 bg-brand-gold/20 rounded-full flex items-center justify-center text-3xl text-brand-gold">👤</div>
          <div>
            <h1 className="text-2xl font-bold text-brand-darkBrown font-arabic">
              {session?.user?.name || 'عميل جديد'}
            </h1>
            <p className="text-brand-accent font-arabic text-sm">{session?.user?.email}</p>
          </div>
        </div>

        <h2 className="text-xl font-arabic font-bold text-brand-darkBrown mb-4 text-center">
          محفظة نقاط الولاء
        </h2>
        <div className="bg-gradient-to-br from-brand-darkBrown to-brand-accent rounded-2xl p-6 text-center mb-6 shadow-lg text-white">
          <p className="font-arabic text-brand-gold text-sm mb-1">رصيدك الحالي من النقاط</p>
          <span className="block text-5xl font-bold font-serif mb-2">{points}</span>
          <p className="text-xs opacity-80 font-arabic">كل 100 نقطة = خصم 10 ريال على طلبك القادم</p>
        </div>

        <div className="space-y-3 mb-6">
          <label className="block text-sm font-arabic text-brand-accent">أدخل كود الحزمة أو الكود الترويجي</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="flex-1 p-3 bg-white/80 rounded-xl border border-brand-beige focus:ring-2 focus:ring-brand-gold outline-none text-brand-darkBrown font-arabic placeholder:text-brand-accent/60"
              placeholder="أدخل الكود هنا..."
            />
            <button
              onClick={redeemCode}
              disabled={isLoading}
              className="bg-brand-gold text-white px-6 py-3 rounded-xl font-arabic font-bold hover:bg-brand-darkBrown transition-colors shadow-md disabled:opacity-50"
            >
              استبدال
            </button>
          </div>
          {message && (
            <div
              className={`text-sm font-arabic mt-2 ${
                message.includes('✅') ? 'text-green-600' : 'text-red-500'
              }`}
            >
              {message}
            </div>
          )}
        </div>

        <div className="text-center text-sm text-brand-accent font-arabic mt-4">
          قم بطلب القهوة المختصة من قائمتنا لتراكم المزيد من النقاط!
        </div>
      </motion.div>
    </div>
  );
}