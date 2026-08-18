import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';

const VALID_CODES: Record<string, number> = {
  'SABR100': 100,
  'COFFEE50': 50,
  'WELCOME10': 10,
};

export async function POST(req: Request) {
  try {
    const session = await getServerSession();
    if (!session?.user?.email) {
      return NextResponse.json({ success: false, message: 'غير مصرح' }, { status: 401 });
    }

    const { code } = await req.json();
    if (!code) {
      return NextResponse.json({ success: false, message: 'الكود مطلوب' });
    }

    const points = VALID_CODES[code.trim().toUpperCase()];
    if (!points) {
      return NextResponse.json({ success: false, message: 'الكود غير صالح' });
    }

    // تحديث نقاط المستخدم
    const updatedUser = await prisma.user.update({
      where: { email: session.user.email },
      data: { points: { increment: points } },
    });

    return NextResponse.json({
      success: true,
      addedPoints: points,
      newTotal: updatedUser.points,
    });
  } catch (error) {
    console.error('خطأ في استبدال الكود:', error);
    return NextResponse.json({ success: false, message: 'خطأ في الخادم' }, { status: 500 });
  }
}