'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useCart } from '../context/CartContext';

export default function MenuPage() {
  const { addToCart } = useCart();
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => {
        // فلترة المنتجات لإظهار منتجات "جبل صبر" فقط
        const sabrProducts = data.filter((p: any) => p.origin === 'جبل صبر - تعز');
        setProducts(sabrProducts);
        setIsLoading(false);
      })
      .catch(() => setIsLoading(false));
  }, []);

  if (isLoading) return <div className="min-h-screen bg-brand-lightBeige pt-24 flex items-center justify-center font-arabic text-brand-gold">جاري تحميل القائمة...</div>;

  return (
    <div className="min-h-screen bg-brand-lightBeige p-6 pt-24">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-serif text-brand-darkBrown mb-2 text-center">قائمة القهوة</h1>
        <p className="text-brand-gold font-arabic text-lg mb-8 text-center">استكشف روائح البن الصبري الأصيلة</p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p, idx) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }}
              className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/40 group">
              <div className="bg-gradient-to-br from-brand-beige to-brand-gold/20 h-40 rounded-2xl mb-4 relative overflow-hidden flex items-center justify-center">
                {p.imageUrl ? <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover" /> : <span className="text-6xl">☕</span>}
                <span className="absolute top-2 right-2 bg-brand-darkBrown text-white px-3 py-1 rounded-full text-xs font-arabic">تحميص {p.roastLevel}</span>
              </div>
              <h3 className="text-xl font-serif text-brand-darkBrown">{p.name}</h3>
              <p className="text-brand-accent font-arabic text-xs mb-4">📍 {p.origin}</p>
              <div className="flex justify-between items-center mt-4 pt-4 border-t border-brand-beige/50">
                <span className="text-2xl font-bold text-brand-gold">{p.price} ريال</span>
                <button onClick={() => addToCart({ id: p.id, name: p.name, price: p.price, image: p.imageUrl || '☕' })}
                  className="bg-brand-darkBrown text-white px-5 py-2 rounded-full font-arabic text-sm hover:bg-brand-gold transition-colors shadow-md">
                  أضف للسلة
                </button>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link href="/" className="inline-block text-brand-accent font-arabic hover:text-brand-gold transition-colors underline decoration-1 underline-offset-4">&larr; العودة للصفحة الرئيسية</Link>
        </div>
      </div>
    </div>
  );
}