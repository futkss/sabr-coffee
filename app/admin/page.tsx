import { prisma } from "@/lib/prisma";
import Link from "next/link";
import UploadSection from "./_components/UploadSection";
import { Prisma } from "@prisma/client";

// تعريف نوع الطلب
type OrderWithUserAndItems = Prisma.OrderGetPayload<{
  include: {
    user: true;
    items: { include: { product: true } };
  };
}>;

// تعريف نوع العنصر داخل الطلب (لإزالة الخطأ الأحمر من الـ map)
type OrderItemWithProduct = Prisma.OrderItemGetPayload<{ include: { product: true } }>;

export default async function AdminPage() {
  // جلب الطلبات مع تحديد النوع
  const orders = await prisma.order.findMany({
    include: {
      user: true,
      items: { include: { product: true } },
    },
    orderBy: { createdAt: "desc" },
  }) as OrderWithUserAndItems[];

  // جلب المنتجات للقائمة المنسدلة
  const products = await prisma.product.findMany();

  return (
    <div className="min-h-screen bg-brand-lightBeige pt-24 pb-12 px-6">
      <div className="max-w-6xl mx-auto">
        
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-serif text-brand-darkBrown">لوحة التحكم</h1>
          <Link href="/" className="text-brand-accent hover:text-brand-gold font-arabic text-sm underline">
            العودة للمتجر
          </Link>
        </div>

        {/* قسم رفع الصور المحلي */}
        <div className="bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-xl border border-white/40 mb-8">
          <h2 className="text-xl font-arabic text-brand-darkBrown mb-4">رفع صورة منتج</h2>
          <UploadSection products={products} />
        </div>

        {/* جدول الطلبات */}
        <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl border border-white/40 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-right">
              <thead className="bg-brand-darkBrown/5 border-b border-brand-beige/50">
                <tr>
                  <th className="p-4 font-arabic text-brand-darkBrown">رقم الطلب</th>
                  <th className="p-4 font-arabic text-brand-darkBrown">العميل</th>
                  <th className="p-4 font-arabic text-brand-darkBrown">المنتجات</th>
                  <th className="p-4 font-arabic text-brand-darkBrown">الإجمالي</th>
                  <th className="p-4 font-arabic text-brand-darkBrown">الحالة</th>
                  <th className="p-4 font-arabic text-brand-darkBrown">تحديث الحالة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-beige/30">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-brand-gold/5 transition-colors">
                    <td className="p-4 font-serif font-bold text-brand-gold">{order.trackingId}</td>
                    <td className="p-4 font-arabic text-brand-accent">
                      <div className="font-bold text-brand-darkBrown">{order.user.name}</div>
                      <div className="text-xs">{order.user.email}</div>
                    </td>
                    <td className="p-4 font-arabic text-sm text-brand-accent">
                      {/* تم إصلاح الخطأ هنا بفضل تعريف النوع OrderItemWithProduct */}
                      {order.items.map((item: OrderItemWithProduct, idx: number) => (
                        <div key={idx}>• {item.product.name} (x{item.quantity})</div>
                      ))}
                    </td>
                    <td className="p-4 font-bold text-brand-darkBrown">{order.totalAmount} ريال</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold font-arabic ${
                        order.status === 'تم التوصيل' ? 'bg-green-100 text-green-700' :
                        order.status === 'في الطريق' ? 'bg-blue-100 text-blue-700' :
                        'bg-brand-gold/20 text-brand-gold'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <form action={`/api/admin/update-status`} method="POST">
                        <input type="hidden" name="orderId" value={order.id} />
                        <select 
                          name="status" 
                          className="bg-white border border-brand-beige rounded-lg p-1 text-sm font-arabic outline-none focus:ring-1 focus:ring-brand-gold"
                          onChange={(e) => e.target.form?.requestSubmit()}
                        >
                          <option value="قيد التحضير" selected={order.status === 'قيد التحضير'}>قيد التحضير</option>
                          <option value="تم التغليف" selected={order.status === 'تم التغليف'}>تم التغليف</option>
                          <option value="في الطريق" selected={order.status === 'في الطريق'}>في الطريق</option>
                          <option value="تم التوصيل" selected={order.status === 'تم التوصيل'}>تم التوصيل</option>
                        </select>
                      </form>
                    </td>
                  </tr>
                ))}
                {orders.length === 0 && (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-brand-accent font-arabic">
                      لا توجد طلبات حتى الآن.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}