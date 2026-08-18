'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useCart } from '../context/CartContext';

export default function CartPage() {
  const { items, addToCart, removeFromCart, totalPrice } = useCart();

  // إذا كانت السلة فارغة
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-brand-lightBeige flex flex-col items-center justify-center p-6 pt-24">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/70 backdrop-blur-md p-12 rounded-3xl shadow-2xl text-center max-w-md border border-white/40"
        >
          <span className="text-8xl block mb-4">🛒</span>
          <h2 className="text-2xl font-serif text-brand-darkBrown mb-2">سلتك فارغة</h2>
          <p className="text-brand-accent font-arabic mb-8">ابدأ رحلة القهوة وأضف بعض البن المختص إلى سلتك!</p>
          <Link href="/menu">
            <span className="inline-block bg-brand-gold text-white px-8 py-3 rounded-full font-arabic hover:bg-brand-darkBrown transition-colors shadow-md cursor-pointer">
              تصفح القائمة
            </span>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-lightBeige pt-24 pb-12 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-serif text-brand-darkBrown mb-2 text-center">عربة التسوق</h1>
        <p className="text-brand-gold font-arabic text-center mb-8">راجع طلبك قبل الشراء</p>

        <div className="flex flex-col lg:flex-row gap-6">
          
          {/* قائمة المنتجات */}
          <div className="flex-1 space-y-4">
            {items.map((item) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/70 backdrop-blur-sm p-4 rounded-2xl flex items-center gap-4 shadow-md border border-white/40"
              >
                <div className="text-4xl w-12 h-12 bg-brand-beige/50 rounded-full flex items-center justify-center">
                  {item.image || '☕'}
                </div>
                <div className="flex-1">
                  <h3 className="font-arabic font-bold text-brand-darkBrown">{item.name}</h3>
                  <p className="text-brand-accent text-sm font-arabic">{item.price} ريال</p>
                </div>
                
                {/* أزرار التحكم في الكمية */}
                <div className="flex items-center gap-2 bg-brand-lightBeige rounded-full px-3 py-1 border border-brand-beige/50">
                  <button 
                    onClick={() => {
                      // إذا كانت الكمية 1، نحذف المنتج بالكامل. إذا كانت أكبر، ننقص واحدة.
                      if (item.quantity === 1) {
                         // (حل بسيط: حذف الكلي)
                         removeFromCart(item.id);
                      } else {
                         // (حل مؤقت: لإدارة الكمية، سنقوم بحذف الكل ثم إعادة إضافة الكمية-1)
                         // هذا حل سريع لأن Context الحالي لا يحتوي على دالة updateQuantity
                         // في الإصدارات المستقبلية سنضيفها، لكن هذا يعمل 100% الآن
                         const updatedItem = { id: item.id, name: item.name, price: item.price, image: item.image };
                         removeFromCart(item.id);
                         for(let i=0; i<item.quantity-1; i++) {
                            addToCart(updatedItem);
                         }
                      }
                    }}
                    className="w-8 h-8 rounded-full hover:bg-brand-gold hover:text-white transition-colors flex items-center justify-center text-brand-accent font-bold"
                  >-</button>
                  <span className="w-6 text-center font-bold text-brand-darkBrown">{item.quantity}</span>
                  <button 
                    onClick={() => addToCart({ id: item.id, name: item.name, price: item.price, image: item.image })}
                    className="w-8 h-8 rounded-full hover:bg-brand-gold hover:text-white transition-colors flex items-center justify-center text-brand-accent font-bold"
                  >+</button>
                </div>

                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-400 hover:text-red-600 transition-colors p-2"
                >
                  🗑️
                </button>
              </motion.div>
            ))}
          </div>

          {/* ملخص الطلب */}
          <div className="w-full lg:w-80 bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-xl border border-white/40 h-fit">
            <h3 className="text-xl font-arabic font-bold text-brand-darkBrown mb-4 border-b border-brand-beige/50 pb-4">ملخص الطلب</h3>
            <div className="flex justify-between items-center mb-2 text-brand-accent font-arabic">
              <span>المنتجات ({items.reduce((sum, i) => sum + i.quantity, 0)})</span>
              <span>{totalPrice} ريال</span>
            </div>
            <div className="flex justify-between items-center mb-6 text-brand-accent font-arabic">
              <span>رسوم التوصيل</span>
              <span className="text-green-600 font-bold">مجاني</span>
            </div>
            <div className="flex justify-between items-center text-xl font-bold text-brand-darkBrown border-t border-brand-beige/50 pt-4 mb-6">
              <span className="font-arabic">الإجمالي</span>
              <span className="text-brand-gold">{totalPrice} ريال</span>
            </div>

            <Link href="/checkout">
              <button className="w-full bg-brand-darkBrown text-white py-4 rounded-full font-arabic font-bold hover:bg-brand-gold transition-colors shadow-md hover:shadow-lg">
                إتمام الطلب
              </button>
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}