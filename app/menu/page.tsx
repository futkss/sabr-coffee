'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useCart } from '../context/CartContext'; // 1. استيراد دالة السلة

const products = [
  { id: 1, name: 'بن صبر (درجة أولى)', roast: 'متوسط', price: 120, flavor: 'شوكولاتة، كراميل، جوز', origin: 'جبل صبر - تعز' },
  { id: 2, name: 'بن يمني حار', roast: 'خفيف', price: 85, flavor: 'حمضيات، زهور، ياسمين', origin: 'صنعاء - اليمن' },
  { id: 3, name: 'بن إثيوبيا يرقاشيف', roast: 'خفيف', price: 95, flavor: 'توت، فواكه استوائية', origin: 'إثيوبيا' },
  { id: 4, name: 'بن كولومبيا سوبريم', roast: 'داكن', price: 110, flavor: 'شوكولاتة داكنة، كاكاو', origin: 'كولومبيا' },
];

export default function MenuPage() {
  // 2. تفعيل دالة الإضافة من السياق
  const { addToCart } = useCart(); 

  return (
    <div className="min-h-screen bg-brand-lightBeige p-6 pt-24">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-serif text-brand-darkBrown mb-2 text-center">قائمة القهوة</h1>
        <p className="text-brand-gold font-arabic text-lg mb-8 text-center">استكشف روائح ونكهات القهوة المختصة</p>
        
        {/* أزرار التصفية */}
        <div className="flex flex-wrap justify-center gap-3 pb-8">
          {['الكل', 'جبل صبر', 'اليمن', 'إثيوبيا', 'كولومبيا'].map(cat => (
            <button key={cat} className="px-6 py-2 bg-white/80 text-brand-darkBrown rounded-full shadow-sm hover:bg-brand-gold hover:text-white transition-colors duration-300 font-arabic border border-brand-beige">
              {cat}
            </button>
          ))}
        </div>

        {/* شبكة المنتجات */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p, idx) => (
            <motion.div 
              key={p.id}
              initial={{ opacity: 0, y: 30 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: idx * 0.1 }}
              className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/40 group"
            >
              <div className="bg-gradient-to-br from-brand-beige to-brand-gold/20 h-40 rounded-2xl mb-4 relative overflow-hidden flex items-center justify-center">
                <span className="text-6xl">☕</span>
                <span className="absolute top-2 right-2 bg-brand-darkBrown text-white px-3 py-1 rounded-full text-xs font-arabic">تحميص {p.roast}</span>
              </div>
              <div className="mb-2 flex justify-between items-start">
                <h3 className="text-xl font-serif text-brand-darkBrown">{p.name}</h3>
              </div>
              <div className="space-y-1 mb-4">
                 <p className="text-brand-accent font-arabic text-xs">📍 {p.origin}</p>
                 <p className="text-brand-accent font-arabic text-sm">إيحاءات: {p.flavor}</p>
              </div>
              <div className="flex justify-between items-center mt-4 pt-4 border-t border-brand-beige/50">
                <span className="text-2xl font-bold text-brand-gold">{p.price} ريال</span>
                
                {/* 3. ربط الزر بدالة addToCart */}
                <button 
                  onClick={() => addToCart({ 
                    id: p.id, 
                    name: p.name, 
                    price: p.price, 
                    image: '☕' // لاحقاً يمكنك استبدال هذه الأيقونة برابط صورة حقيقي من قاعدة البيانات
                  })}
                  className="bg-brand-darkBrown text-white px-5 py-2 rounded-full font-arabic text-sm hover:bg-brand-gold transition-colors shadow-md"
                >
                  أضف للسلة
                </button>

              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
            <Link href="/" className="inline-block text-brand-accent font-arabic hover:text-brand-gold transition-colors underline decoration-1 underline-offset-4">
                &larr; العودة للصفحة الرئيسية
            </Link>
        </div>
      </div>
    </div>
  );
}