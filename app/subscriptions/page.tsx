'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function SubscriptionsPage() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const plans = [
    {
      id: 'sabr-monthly',
      name: 'اشتراك بن صبر الشهري',
      description: 'كيس 250 جرام من بن صبر الدرجة الأولى يتم توصيله شهرياً لباب منزلك.',
      price: 110,
      originalPrice: 120,
      frequency: 'شهري',
      isBest: true
    },
    {
      id: 'yemeni-weekly',
      name: 'اشتراك البن اليمني الأسبوعي',
      description: 'كيس 200 جرام من البن اليمني الحار، يتم توصيله أسبوعياً للاستمتاع بالطازج دائماً.',
      price: 75,
      originalPrice: 85,
      frequency: 'أسبوعي',
      isBest: false
    },
    {
      id: 'ethiopia-monthly',
      name: 'اشتراك بن إثيوبيا الشهري',
      description: 'استمتع بنكهات التوت والفواكه الاستوائية مع كيس 250 جرام شهرياً.',
      price: 85,
      originalPrice: 95,
      frequency: 'شهري',
      isBest: false
    }
  ];

  const handleSubscribe = (planId: string) => {
    setSelectedPlan(planId);
    // هنا في المستقبل سنقوم بحفظ هذا الاشتراك في قاعدة البيانات (جدول Subscription)
    setTimeout(() => {
      alert(`🎉 تم تفعيل اشتراكك بنجاح! سيتم توصيل القهوة إليك ${plans.find(p => p.id === planId)?.frequency}اً.`);
      setSelectedPlan(null);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-brand-lightBeige pt-24 pb-12 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif text-brand-darkBrown mb-2">اشتراكات البن الدورية</h1>
          <p className="text-brand-gold font-arabic text-lg">استمتع بالقهوة الطازجة تصل إلى باب منزلك بانتظام، مع خصومات حصرية للمشتركين!</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <motion.div 
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border-2 relative flex flex-col ${
                plan.isBest ? 'border-brand-gold' : 'border-white/40'
              }`}
            >
              {plan.isBest && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-gold text-white px-4 py-1 rounded-full text-sm font-arabic shadow-md">
                  الأكثر اختياراً
                </span>
              )}

              <h3 className="text-xl font-bold font-arabic text-brand-darkBrown text-center mb-2">{plan.name}</h3>
              <p className="text-brand-accent font-arabic text-sm text-center mb-6 leading-relaxed">{plan.description}</p>
              
              <div className="text-center mb-6">
                <span className="text-3xl font-bold text-brand-darkBrown">{plan.price} ريال</span>
                <span className="text-sm text-brand-accent line-through ml-2 font-arabic">{plan.originalPrice} ريال</span>
                <p className="text-brand-gold text-sm font-arabic mt-1">توفير {Math.round((1 - plan.price/plan.originalPrice) * 100)}% مع الاشتراك</p>
              </div>

              <div className="flex justify-center items-center gap-2 text-brand-accent font-arabic text-sm mb-6 border-t border-brand-beige/50 pt-4">
                <span className="bg-brand-gold/10 px-3 py-1 rounded-full text-brand-gold">📦 {plan.frequency}</span>
              </div>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                disabled={selectedPlan === plan.id}
                onClick={() => handleSubscribe(plan.id)}
                className={`w-full py-3 rounded-full font-arabic font-bold transition-all shadow-md ${
                  selectedPlan === plan.id
                    ? 'bg-brand-accent text-white cursor-not-allowed'
                    : 'bg-brand-darkBrown text-white hover:bg-brand-gold'
                }`}
              >
                {selectedPlan === plan.id ? 'جاري التفعيل...' : 'اشترك الآن'}
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* العودة وتفاصيل إضافية */}
        <div className="text-center mt-12 bg-white/60 backdrop-blur-sm p-6 rounded-2xl max-w-2xl mx-auto border border-white/40">
          <p className="font-arabic text-brand-accent text-sm">
            * يمكنك إلغاء الاشتراك في أي وقت من خلال صفحة الملف الشخصي. 
            <br/>سيتم خصم المبلغ تلقائياً في بداية كل دورة.
          </p>
        </div>

        <div className="text-center mt-8">
          <Link href="/" className="inline-block text-brand-accent font-arabic hover:text-brand-gold transition-colors underline decoration-1 underline-offset-4">
            &larr; العودة للصفحة الرئيسية
          </Link>
        </div>
      </div>
    </div>
  );
}