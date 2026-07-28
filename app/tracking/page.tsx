'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function TrackingPage() {
  // حالة الطلب الحالية (للمحاكاة)
  const [currentStep, setCurrentStep] = useState(0);
  
  // مراحل تتبع الطلب
  const steps = [
    { id: 1, label: 'تم استلام الطلب', icon: '📦' },
    { id: 2, label: 'جاري تحضير القهوة', icon: '☕' },
    { id: 3, label: 'في الطريق إليك', icon: '🚚' },
    { id: 4, label: 'تم التوصيل بنجاح', icon: '✅' },
  ];

  // محاكاة تطور الطلب (حتى يبدو حقيقياً خلال 4 ثوانٍ)
  useEffect(() => {
    if (currentStep < steps.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStep((prev) => prev + 1);
      }, 2000); // يتقدم خطوة كل ثانيتين
      return () => clearTimeout(timer);
    }
  }, [currentStep, steps.length]);

  return (
    <div className="min-h-screen bg-brand-lightBeige pt-24 pb-12 px-6 flex justify-center">
      <div className="w-full max-w-lg">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/80 backdrop-blur-xl border border-white/40 rounded-3xl p-8 shadow-2xl"
        >
          <div className="text-center mb-8">
            <h1 className="text-3xl font-serif text-brand-darkBrown mb-2">تتبع طلبك</h1>
            <p className="text-brand-gold font-arabic text-sm">رقم الطلب: #SABR-2026-01</p>
          </div>

          {/* شريط التقدم المتدرج */}
          <div className="relative mb-12">
            {/* الخط الخلفي */}
            <div className="absolute top-1/2 left-8 right-8 h-1 bg-brand-beige -translate-y-1/2 rounded-full"></div>
            
            {/* الخط الأمامي (حسب التقدم) */}
            <div 
              className="absolute top-1/2 left-8 h-1 bg-brand-gold -translate-y-1/2 rounded-full transition-all duration-700"
              style={{ width: `${(currentStep / (steps.length - 1)) * 100}%`, right: currentStep === 0 ? 'auto' : '8px' }}
            ></div>

            {/* النقاط والمراحل */}
            <div className="relative flex justify-between items-center">
              {steps.map((step, index) => {
                const isActive = index <= currentStep;
                return (
                  <div key={step.id} className="flex flex-col items-center z-10 w-16">
                    <div 
                      className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold transition-all duration-500 shadow-md ${
                        isActive 
                          ? 'bg-brand-gold text-white scale-110 shadow-lg shadow-brand-gold/50' 
                          : 'bg-brand-lightBeige text-brand-accent border-2 border-brand-beige'
                      }`}
                    >
                      {isActive ? step.icon : index + 1}
                    </div>
                    <span 
                      className={`mt-2 text-xs font-arabic text-center transition-colors duration-300 ${
                        isActive ? 'text-brand-darkBrown font-bold' : 'text-brand-accent'
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* تفاصيل الحالة الحالية */}
          <div className="bg-brand-lightBeige rounded-2xl p-4 text-center border border-brand-beige/50 mb-6">
            <p className="font-arabic text-brand-darkBrown text-lg">
              {currentStep === steps.length - 1 
                ? '🎉 تهانينا! تم تسليم طلبك.' 
                : `الحالة الحالية: ${steps[currentStep].label}`
              }
            </p>
            {currentStep < steps.length - 1 && (
              <p className="text-brand-accent text-sm font-arabic mt-1">
                (يتم تحديث الحالة تلقائياً...)
              </p>
            )}
          </div>

          {/* الزر الوهمي لتحديث الحالة يدوياً (للتجربة) */}
          <button 
            onClick={() => setCurrentStep(prev => Math.min(prev + 1, steps.length - 1))}
            className="w-full py-3 bg-brand-darkBrown text-white rounded-full font-arabic hover:bg-brand-gold transition-colors shadow-md"
          >
            تحديث الحالة يدوياً
          </button>
        </motion.div>

        {/* العودة للصفحة الرئيسية */}
        <div className="text-center mt-8">
          <Link href="/" className="inline-block text-brand-accent font-arabic hover:text-brand-gold transition-colors underline decoration-1 underline-offset-4">
            &larr; العودة للصفحة الرئيسية
          </Link>
        </div>
      </div>
    </div>
  );
}