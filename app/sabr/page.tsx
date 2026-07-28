'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

export default function SabrPage() {
  // بيانات طرق التحضير
  const brewingMethods = [
    {
      id: 'v60',
      title: 'V60 (تقطير)',
      steps: [
        '1. ضع الفلتر الورقي في الـ V60 واشطفه بالماء الساخن للتخلص من طعم الورق.',
        '2. أضف 15 جرام من القهوة المطحونة (طحن متوسط النعومة).',
        '3. صب 30 مل من الماء (95 درجة مئوية) للـ "Blooming" وانتظر 30 ثانية.',
        '4. أضف 220 مل من الماء المتبقي بشكل حلزوني وبطيء لمدة 2.5 دقيقة تقريباً.',
        '5. استمتع بقهوتك النقية!'
      ],
      tip: '✧ ينصح باستخدام الماء بدرجة حرارة 93-96 درجة مئوية للحصول على أفضل استخلاص.'
    },
    {
      id: 'chemex',
      title: 'Chemex',
      steps: [
        '1. ضع فلتر Chemex الورقي (المطوي بشكل خاص) في الجزء العلوي.',
        '2. اشطف الفلتر بالماء الساخن، ثم تخلص من ماء الشطف.',
        '3. أضف 20 جرام من القهوة المطحونة (طحن خشن قليلاً).',
        '4. صب 40 مل من الماء للـ "Blooming" وانتظر 30-45 ثانية.',
        '5. أضف 280 مل من الماء المتبقي ببطء وبشكل دائري لمدة 3-4 دقائق.'
      ],
      tip: '✧ تتميز Chemex بفلترها السميك الذي يعطي كوباً نقياً جداً خالياً من الرواسب.'
    },
    {
      id: 'aeropress',
      title: 'AeroPress',
      steps: [
        '1. ضع الفلتر في الغطاء وقم بربطه بإحكام في أسفل الـ AeroPress.',
        '2. ضع الجهاز فوق كوبك، وأضف 15 جرام من القهوة (طحن ناعم).',
        '3. صب 200 مل من الماء (85 درجة مئوية) وحرك الخليط بملعقة لمدة 10 ثوانٍ.',
        '4. ضع المكبس (Plunger) وابدأ بالضغط ببطء وثبات حتى تسمع صوت هسهسة.',
        '5. استمتع بقهوة غنية بالجسم والنكهة!'
      ],
      tip: '✧ يمكنك عكس طريقة التخمير (Inverted Method) للحصول على نكهة أكثر كثافة.'
    },
    {
      id: 'espresso',
      title: 'إسبريسو',
      steps: [
        '1. سخن جهاز الإسبريسو والكوب قبل البدء.',
        '2. أضف 18 جرام من القهوة المطحونة (طحن ناعم جداً) إلى الـ Portafilter.',
        '3. اضغط القهوة بقوة متساوية باستخدام الـ Tamper لضمان سطح مستوٍ.',
        '4. ابدأ عملية الاستخلاص، مدة الاستخلاص المثالية هي 25-30 ثانية.',
        '5. استمتع برائحة الكاكاو الغنية والقوية!'
      ],
      tip: '✧ للحصول على إسبريسو مثالي، استخدم بن صبر التحميص المتوسط ودرجة طحن ناعمة جداً.'
    }
  ];

  // حالة لتحديد الطريقة المختارة (الافتراضي هو الطريقة الأولى أو null)
  const [selectedMethod, setSelectedMethod] = useState(brewingMethods[0]);

  return (
    <div className="min-h-screen bg-brand-lightBeige pt-24 pb-12 px-6 flex justify-center">
      <div className="max-w-4xl w-full">
        
        {/* رأس الصفحة بعنوان جبل صبر */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1 className="text-5xl font-serif text-brand-darkBrown mb-2">جبل صبر</h1>
          <p className="text-brand-gold font-arabic text-xl">إرث القهوة اليمنية الأصيلة</p>
        </motion.div>

        {/* صورة بانر رمزية للجبل */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full h-72 bg-gradient-to-r from-brand-darkBrown/80 via-brand-gold/40 to-brand-beige rounded-3xl mb-10 flex items-center justify-center shadow-xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-black/10 backdrop-blur-sm"></div>
          <span className="text-9xl drop-shadow-2xl relative z-10">🏔️☕</span>
        </motion.div>

        {/* المحتوى والموسوعة */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border border-white/40 space-y-8"
        >
          {/* القصة التاريخية */}
          <div className="text-center md:text-right">
            <h3 className="text-2xl font-arabic font-bold text-brand-darkBrown mb-4">حكاية البن الصبري</h3>
            <p className="font-arabic text-brand-accent text-lg leading-relaxed text-justify md:text-right">
              ينمو بن صبر على سفوح جبل صبر الشامخ في محافظة تعز، على ارتفاع يزيد عن 2500 متر فوق سطح البحر. 
              يمنحه المناخ الجبلي البارد والتربة البركانية الغنية طعماً استثنائياً وإيحاءات فريدة لا تُنسى، 
              حيث يجمع بين نكهة الشوكولاتة الداكنة والفواكه المجففة في تناغم بديع.
            </p>
          </div>

          {/* الإحصائيات والخصائص البارزة */}
          <div className="grid grid-cols-2 gap-4 border-t border-brand-beige/50 pt-8">
            <div className="bg-brand-lightBeige p-6 rounded-2xl text-center shadow-sm border border-brand-cream">
              <span className="block text-3xl font-bold text-brand-gold">2500 م</span>
              <span className="font-arabic text-brand-darkBrown mt-1 block">الارتفاع عن البحر</span>
            </div>
            <div className="bg-brand-lightBeige p-6 rounded-2xl text-center shadow-sm border border-brand-cream">
              <span className="block text-3xl font-bold text-brand-gold">دورة ظلية</span>
              <span className="font-arabic text-brand-darkBrown mt-1 block">طريقة المعالجة</span>
            </div>
            <div className="col-span-2 bg-brand-lightBeige p-6 rounded-2xl text-center shadow-sm border border-brand-cream">
              <span className="block text-2xl font-bold text-brand-gold">شوكولاتة - كراميل - جوز</span>
              <span className="font-arabic text-brand-darkBrown mt-1 block">إيحاءات عطرية ونكهة فريدة</span>
            </div>
          </div>

          {/* 🆕 طرق التحضير التفاعلية (التعديل الجديد) */}
          <div className="border-t border-brand-beige/50 pt-8">
            <h3 className="text-xl font-arabic font-bold text-brand-darkBrown mb-6 text-center">طرق التحضير المثالية</h3>
            
            {/* أزرار طرق التحضير */}
            <div className="flex flex-wrap gap-3 justify-center mb-8">
              {brewingMethods.map((method) => (
                <button
                  key={method.id}
                  onClick={() => setSelectedMethod(method)}
                  className={`px-6 py-3 rounded-full font-arabic text-sm transition-all duration-300 shadow-sm border-2 
                    ${selectedMethod.id === method.id 
                      ? 'bg-brand-gold text-white border-brand-gold shadow-md shadow-brand-gold/30 scale-105' 
                      : 'bg-brand-lightBeige text-brand-darkBrown border-brand-beige hover:border-brand-gold hover:text-brand-gold'
                    }`}
                >
                  {method.title}
                </button>
              ))}
            </div>

            {/* عرض الخطوات التفصيلية للطريقة المختارة */}
            <AnimatePresence mode="wait">
              <motion.div 
                key={selectedMethod.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-brand-lightBeige/80 rounded-2xl p-6 border border-brand-beige/50 shadow-inner"
              >
                <h4 className="text-lg font-arabic font-bold text-brand-darkBrown mb-3">
                  خطوات تحضير {selectedMethod.title}
                </h4>
                <ul className="space-y-2 font-arabic text-brand-accent text-sm mb-4">
                  {selectedMethod.steps.map((step, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-brand-gold font-bold mt-0.5">{index + 1}.</span>
                      {step}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 p-3 bg-brand-gold/10 rounded-xl border border-brand-gold/20 text-brand-darkBrown text-sm font-arabic">
                  {selectedMethod.tip}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </motion.div>

        {/* زر العودة */}
        <div className="text-center mt-12">
            <Link href="/menu" className="inline-block bg-brand-darkBrown text-white px-8 py-3 rounded-full font-arabic shadow-md hover:bg-brand-gold transition-colors duration-300">
                استكشف قائمة القهوة &rarr;
            </Link>
        </div>
      </div>
    </div>
  );
}