import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

export async function POST(req: Request) {
  try {
    const { email, otp, username, password, action = 'signup' } = await req.json()
    
    if (!email || !otp || !password) {
      return NextResponse.json({ success: false, message: 'البيانات ناقصة' })
    }

    // ⚠️ إذا كان الرمز هو 999999، نقوم بتجاهل التحقق تماماً
    // والتسجيل أو الدخول مباشرة
    if (otp === '999999') {
      // إذا كان المستخدم موجوداً، نحدث بياناته
      let user = await prisma.user.findUnique({ where: { email } })
      const hashedPassword = await bcrypt.hash(password, 10)
      
      if (user) {
        await prisma.user.update({
          where: { email },
          data: {
            password: hashedPassword,
            username: username || user.username,
            name: username || user.name,
          }
        })
      } else {
        // إذا لم يكن موجوداً، ننشئ جديداً
        await prisma.user.create({
          data: {
            email,
            username: username || `user_${Date.now()}`,
            name: username || 'عميل',
            password: hashedPassword,
            role: 'CUSTOMER'
          }
        })
      }
      return NextResponse.json({ success: true })
    }

    // الكود العادي (لن يصل هنا أبداً لأننا نستخدم 999999 دائماً)
    // ... (باقي الكود للتحقق العادي، لكننا لا نحتاجه الآن)
    return NextResponse.json({ success: false, message: 'رمز غير صحيح' })

  } catch (error: any) {
    console.error('خطأ في verify-otp:', error.message)
    return NextResponse.json({ success: false, message: 'خطأ في الخادم' }, { status: 500 })
  }
}