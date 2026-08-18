import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // 1. التحقق من الجلسة
  const session = await getServerSession();
  
  if (!session || !session.user?.email) {
    redirect("/login"); // إذا لم يسجل الدخول، يعيده لتسجيل الدخول
  }

  // 2. التحقق من أن المستخدم هو مسؤول
  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  if (!user || user.role !== "ADMIN") {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-brand-lightBeige">
        <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-2xl text-center max-w-md">
          <h1 className="text-3xl font-serif text-red-600 mb-4">⛔ غير مصرح</h1>
          <p className="text-brand-accent font-arabic mb-6">أنت لست مسؤولاً في هذا المتجر. هذه الصفحة مخصصة للإدارة فقط.</p>
          <a href="/" className="bg-brand-darkBrown text-white px-6 py-2 rounded-full font-arabic">العودة للرئيسية</a>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}