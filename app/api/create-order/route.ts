import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const { email, items, totalPrice, formData, paymentMethod } = await req.json();

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return NextResponse.json({ message: 'المستخدم غير موجود' }, { status: 404 });

    // إنشاء الطلب مع طريقة الدفع
    const order = await prisma.order.create({
      data: {
        userId: user.id,
        totalAmount: totalPrice,
        status: 'قيد التحضير',
        trackingId: `SABR-${Date.now()}`,
        paymentMethod: paymentMethod, // ✅ حفظ طريقة الدفع
        items: {
          create: items.map((item: any) => ({
            productId: item.id.toString(),
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
      include: { items: true },
    });

    return NextResponse.json({ success: true, order });

  } catch (error: any) {
    console.error('خطأ في إنشاء الطلب:', error.message);
    return NextResponse.json({ message: 'فشل في إنشاء الطلب' }, { status: 500 });
  }
}