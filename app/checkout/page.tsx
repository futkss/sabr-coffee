'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '../context/CartContext';
import { useSession } from 'next-auth/react';
import { motion } from 'framer-motion';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCart();
  const { data: session } = useSession();
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    address: '',
    phone: '',
  });

  // ✅ إضافة حالة لاختيار طريقة الدفع
  const [paymentMethod, setPaymentMethod] = useState('');

  const paymentOptions = [
    { id: 'cash', name: 'كاش (الدفع عند الاستلام)', icon: '💵' },
    { id: 'krimi', name: 'كريمي', icon: '🟡' },
    { id: 'jeeb', name: 'جيب', icon: '🔵' },
    { id: 'jawaly', name: 'جوالي', icon: '🟣' },
    { id: 'card', name: 'فيزا / ماستركارد', icon: '💳' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return alert('سلتك فارغة!');
    if (!session?.user?.email) return alert('يرجى تسجيل الدخول أولاً.');
    if (!paymentMethod) return alert('يرجى اختيار طريقة الدفع.');

    setIsLoading(true);
    try {
      const response = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: session.user.email,
          items: items,
          totalPrice: totalPrice,
          formData: formData,
          paymentMethod: paymentMethod, // ✅ إرسال طريقة الدفع
        }),
      });

      const data = await response.json();
      if (response.ok) {
        clearCart();
        router.push('/profile');
      } else {
        alert(data.message || 'فشل في إتمام الطلب');
      }
    } catch (error) {
      alert('حدث خطأ أثناء الاتصال بالخادم');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-lightBeige pt-24 pb-12 px-6 flex justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-2xl border border-white/40"
      >
        <h1 className="text-3xl font-serif text-brand-darkBrown mb-2 text-center">إتمام الطلب</h1>
        <p className="text-brand-gold font-arabic text-center mb-6">أدخل بيانات التوصيل واختر طريقة الدفع</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* قسم بيانات العميل */}
          <div className="space-y-3">
            <h3 className="font-arabic text-brand-darkBrown font-bold border-b border-brand-beige/30 pb-2">بيانات التوصيل</h3>
            <div>
              <label className="block text-brand-accent font-arabic text-sm mb-1">الاسم الكامل</label>
              <input required type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-white/70 border border-brand-beige rounded-xl p-3 focus:ring-2 focus:ring-brand-gold outline-none text-brand-darkBrown" />
            </div>
            <div>
              <label className="block text-brand-accent font-arabic text-sm mb-1">رقم الهاتف</label>
              <input required type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-white/70 border border-brand-beige rounded-xl p-3 focus:ring-2 focus:ring-brand-gold outline-none text-brand-darkBrown" />
            </div>
            <div>
              <label className="block text-brand-accent font-arabic text-sm mb-1">عنوان التوصيل</label>
              <textarea required rows={3} value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full bg-white/70 border border-brand-beige rounded-xl p-3 focus:ring-2 focus:ring-brand-gold outline-none text-brand-darkBrown resize-none" />
            </div>
          </div>

          {/* ✅ قسم اختيار طريقة الدفع (جديد) */}
          <div className="space-y-3">
            <h3 className="font-arabic text-brand-darkBrown font-bold border-b border-brand-beige/30 pb-2">طرق الدفع</h3>
            <div className="grid grid-cols-1 gap-2">
              {paymentOptions.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setPaymentMethod(option.id)}
                  className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all duration-200 font-arabic ${
                    paymentMethod === option.id
                      ? 'border-brand-gold bg-brand-gold/10 text-brand-darkBrown'
                      : 'border-brand-beige/50 bg-white/50 text-brand-accent hover:border-brand-gold/50'
                  }`}
                >
                  <span className="text-2xl">{option.icon}</span>
                  <span className="font-medium">{option.name}</span>
                  {paymentMethod === option.id && <span className="mr-auto text-brand-gold text-sm">✓</span>}
                </button>
              ))}
            </div>
            {!paymentMethod && <p className="text-red-500 text-xs font-arabic text-center">* الرجاء اختيار طريقة دفع.</p>}
          </div>

          <div className="border-t border-brand-beige/50 pt-4 mt-2">
            <div className="flex justify-between text-brand-darkBrown font-bold">
              <span className="font-arabic">الإجمالي</span>
              <span className="text-brand-gold">{totalPrice} ريال</span>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-brand-gold text-white py-4 rounded-full font-arabic font-bold hover:bg-brand-darkBrown transition-colors shadow-md disabled:opacity-50"
          >
            {isLoading ? 'جاري معالجة الطلب...' : 'تأكيد الطلب'}
          </button>
        </form>
      </motion.div>
    </div>
  );
}