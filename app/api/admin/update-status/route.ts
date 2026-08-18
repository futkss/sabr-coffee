import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const orderId = formData.get("orderId") as string;
    const status = formData.get("status") as string;

    if (!orderId || !status) {
      return NextResponse.json({ error: "بيانات ناقصة" }, { status: 400 });
    }

    // تحديث حالة الطلب في قاعدة البيانات
    await prisma.order.update({
      where: { id: orderId },
      data: { status },
    });

    // إعادة التوجيه إلى لوحة التحكم بعد التحديث
    return NextResponse.redirect(new URL("/admin", req.url));

  } catch (error) {
    console.error("خطأ في تحديث الحالة:", error);
    return NextResponse.json({ error: "فشل التحديث" }, { status: 500 });
  }
}