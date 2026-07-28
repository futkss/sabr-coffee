import { NextResponse } from 'next/server';
import OpenAI from 'openai';

export async function POST(req: Request) {
  try {
    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ 
        reply: '❌ خطأ: لم يتم العثور على مفتاح OpenRouter. تأكد من وجوده في ملف `.env.local`.' 
      }, { status: 500 });
    }

    const openai = new OpenAI({
      baseURL: 'https://openrouter.ai/api/v1',
      apiKey: apiKey,
      defaultHeaders: {
        'HTTP-Referer': 'http://localhost:3000',
        'X-Title': 'SABR Coffee AI',
      }
    });

    const { messages } = await req.json();

    const systemPrompt = `
      أنت خبير قهوة عالمي وبارستا محترف. تمتلك موسوعة كاملة عن القهوة المختصة.
      مهامك: الإجابة بدقة 100% باللغة العربية الفصحى المبسطة عن أي سؤال عن القهوة.
      إذا سُئلت عن شيء خارج القهوة، ترفض بلباقة.
    `;

    // ✅ استخدام GPT-4o-mini عبر OpenRouter (يعمل برصيدك المجاني المبدئي)
    const completion = await openai.chat.completions.create({
      model: 'openai/gpt-4o-mini', // لاحظ: بدون :free، سيعمل برصيدك الافتتاحي المجاني
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages
      ],
      temperature: 0.7,
    });

    return NextResponse.json({ reply: completion.choices[0].message.content });

  } catch (error: any) {
    console.error("خطأ OpenRouter:", error.message);
    return NextResponse.json({ 
      reply: `⚠️ حدث خطأ في الاتصال بـ OpenRouter: ${error.message}` 
    }, { status: 500 });
  }
}