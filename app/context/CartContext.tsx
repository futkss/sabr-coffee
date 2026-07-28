'use client';
import { createContext, useContext, useState, ReactNode } from 'react';
import toast from 'react-hot-toast';

// تعريف شكل المنتج في السلة
type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string; // يمكنك إضافة رابط صورة لاحقاً
};

type CartContextType = {
  items: CartItem[];
  addToCart: (product: Omit<CartItem, 'quantity'>) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
  totalPrice: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  // حساب السعر الإجمالي
  const totalPrice = items.reduce((total, item) => total + item.price * item.quantity, 0);

  const addToCart = (product: Omit<CartItem, 'quantity'>) => {
    setItems((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);
      if (existingItem) {
        // إذا المنتج موجود نزيد الكمية فقط
        toast.success(`تمت إضافة ${product.name} إضافية إلى السلة!`, {
          icon: '☕',
          style: { fontFamily: 'Cairo, sans-serif' } // لضمان الخط العربي
        });
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        // منتج جديد
        toast.success(`تم إضافة ${product.name} إلى السلة!`, {
          icon: '🛒',
          style: { fontFamily: 'Cairo, sans-serif' }
        });
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    toast('تم إزالة المنتج من السلة', { icon: '🗑️' });
  };

  const clearCart = () => {
    setItems([]);
  };

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, clearCart, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

// دالة مساعدة لاستخدام السياق بسهولة
export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}