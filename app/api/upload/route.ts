import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const productId = formData.get('productId') as string;

    if (!file) {
      return NextResponse.json({ error: 'لم يتم رفع ملف' }, { status: 400 });
    }

    // تحويل الملف إلى Buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // مسار الحفظ
    const uploadDir = path.join(process.cwd(), 'public/uploads');
    
    // التأكد من وجود المجلد
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    // إنشاء اسم فريد للملف
    const timestamp = Date.now();
    const ext = file.name.split('.').pop();
    const fileName = `${productId}-${timestamp}.${ext}`;
    const filePath = path.join(uploadDir, fileName);

    // حفظ الملف فعليًا
    fs.writeFileSync(filePath, buffer);

    // إنشاء الرابط الذي سيظهر في المتصفح
    const imageUrl = `/uploads/${fileName}`;

    return NextResponse.json({ url: imageUrl });

  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: 'خطأ في الخادم' }, { status: 500 });
  }
}