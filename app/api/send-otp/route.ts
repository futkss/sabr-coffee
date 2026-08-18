import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { randomInt } from 'crypto'

export async function POST(req: Request) {
  try {
    const { email } = await req.json()
    if (!email) return NextResponse.json({ error: 'البريد مطلوب' }, { status: 400 })

    // ✅ وضع التطوير: إنشاء المستخدم فوراً دون إرسال إيميل
    // هذا سيعمل محلياً فقط، ولن يحتاج لأي مفتاح API
    const otp = randomInt(100000, 999999).toString()
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000)
    const tempUsername = `temp_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`

    await prisma.user.upsert({
      where: { email },
      update: { otp, otpExpiry },
      create: { email, name: 'عميل جديد', username: tempUsername, otp, otpExpiry }
    })

    // طباعة الرمز في الـ CMD للتحقق (للتأكد فقط)
    console.log(`🔑 [DEV] رمز التحقق لـ ${email} هو: ${otp}`)

    return NextResponse.json({ message: 'تم إرسال الرمز' })

  } catch (error: any) {
    console.error('❌ خطأ في الخادم:', error.message)
    return NextResponse.json({ error: 'فشل الإرسال' }, { status: 500 })
  }
}