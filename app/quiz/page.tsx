'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function QuizPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});
  const [result, setResult] = useState<string | null>(null);

  // بيانات الأسئلة والاختيارات
  const questions = [
    {
      id: 1,
      text: 'ما هو المذاق الذي تفضله في قهوتك؟',
      options: [
        { label: 'شوكولاتة وجوز', value: 'chocolate' },
        { label: 'فواكه استوائية وحمضيات', value: 'fruity' },
        { label: 'زهور وياسمين', value: 'floral' }
      ]
    },
    {
      id: 2,
      text: 'كيف تفضل قوتها؟',
      options: [
        { label: 'خفيفة ومشرقة', value: 'light' },
        { label: 'متوسطة ومتوازنة', value: 'medium' },
        { label: 'قوية وداكنة', value: 'dark' }
      ]
    },
    {
      id: 3,
      text: 'متى تشرب قهوتك عادةً؟',
      options: [
        { label: 'بعد الإفطار', value: 'morning' },
        { label: 'بعد الغداء', value: 'afternoon' },
        { label: 'في المساء', value: 'evening' }
      ]
    }
  ];

  const handleSelect = (value: string) => {
    setAnswers({ ...answers, [questions[step].id]: value });
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      calculateResult();
    }
  };

  const calculateResult = () => {
    // منطق بسيط لاختيار القهوة بناءً على الإجابات (يمكنك توسيعه لاحقاً)
    const preferredFlavor = answers[1];
    if (preferredFlavor === 'chocolate') {
      setResult('بناءً على تفضيلاتك، نوصي بشدة بـ **بن صبر (الدرجة الأولى)**! نكهات الشوكولاتة والجوز ستبهرك، وهو مثالي لتحضيره كإسبريسو أو V60.');
    } else if (preferredFlavor === 'fruity') {
      setResult('أنت تبحث عن النكهات المشرقة! جرب **بن إثيوبيا يرقاشيف**. حموضته الفاكهية ونكهات التوت ستضفي متعة استثنائية لفنجانك.');
    } else {
      setResult('نكهة زهرية رقيقة! **بن اليمن الحار** هو خيارك المثالي. إيحاءات الياسمين والحمضيات تجعله قهوة مميزة جداً.');
    }
  };

  const resetQuiz = () => {
    setStep(0);
    setAnswers({});
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-brand-lightBeige flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-serif text-brand-darkBrown mb-2 text-center">اختبار الذوق</h1>
        <p className="text-brand-gold font-arabic text-center mb-8">دعنا نعرف ذوقك لنختار لك الأفضل</p>

        {!result ? (
          <motion.div 
            key={step}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-2xl border border-white/40"
          >
            <div className="mb-2 flex justify-between text-sm text-brand-accent font-arabic">
              <span>السؤال {step + 1} من {questions.length}</span>
              <span>{Math.round(((step + 1) / questions.length) * 100)}%</span>
            </div>
            <div className="w-full bg-brand-beige/50 h-2 rounded-full mb-6 overflow-hidden">
              <div 
                className="h-full bg-brand-gold rounded-full transition-all duration-300"
                style={{ width: `${((step + 1) / questions.length) * 100}%` }}
              ></div>
            </div>

            <h2 className="text-xl font-arabic font-bold text-brand-darkBrown mb-6 text-center">
              {questions[step].text}
            </h2>

            <div className="space-y-3">
              {questions[step].options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleSelect(option.value)}
                  className="w-full p-4 text-brand-darkBrown bg-brand-lightBeige border border-brand-beige rounded-xl hover:bg-brand-gold hover:text-white transition-all duration-300 font-arabic shadow-sm text-lg"
                >
                  {option.label}
                </button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-2xl border border-white/40 text-center"
          >
            <div className="text-6xl mb-4">☕</div>
            <h2 className="text-2xl font-serif text-brand-darkBrown mb-4">استعدادك للقهوة جاهز!</h2>
            <p className="font-arabic text-brand-accent leading-relaxed text-lg mb-8 whitespace-pre-line">
              {result}
            </p>
            <div className="flex flex-col gap-3">
              <Link href="/menu">
                <button className="w-full bg-brand-gold text-white py-3 rounded-full font-arabic shadow-md hover:shadow-lg transition-all">
                  استكشف القائمة الآن
                </button>
              </Link>
              <button onClick={resetQuiz} className="text-brand-accent hover:text-brand-gold font-arabic transition-colors underline decoration-1 underline-offset-2">
                أعد الاختبار
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}