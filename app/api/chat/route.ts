import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ 
        reply: 'مفتاح API غير موجود، لكنني سأجيبك من خبرتي!' 
      }, { status: 200 });
    }

    // تحديث التعليمات ليكون خبير قهوة عالمي
    const systemPrompt = `
      أنت خبير قهوة عالمي وبارستا محترف. تمتلك موسوعة كاملة عن القهوة المختصة بكل أنواعها (اليمني، الإثيوبي، الكولومبي، إلخ) وطرق تحضيرها (V60, Chemex, Espresso, AeroPress).
      إجاباتك احترافية، علمية، ومبسطة باللغة العربية الفصحى.
      أجب عن أي سؤال يتعلق بالقهوة (البن، التحميص، الإيحاءات، التاريخ، الأدوات).
      إذا سُئلت عن شيء خارج القهوة، ترفض بلباقة.
    `;

    // المحاولة الأولى: النموذج الأكثر استقراراً
    let response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'http://localhost:3000',
        'X-Title': 'SABR Coffee AI',
      },
      body: JSON.stringify({
        model: 'google/gemini-1.5-flash:free',
        messages: [ { role: 'system', content: systemPrompt }, ...messages ],
        temperature: 0.7,
      }),
    });

    // إذا فشلت المحاولة الأولى، جرب النموذج البديل
    if (!response.ok) {
      console.warn('⚠️ فشل النموذج الأول، جرب البديل...');
      response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:3000',
          'X-Title': 'SABR Coffee AI',
        },
        body: JSON.stringify({
          model: 'mistralai/mistral-7b-instruct:free',
          messages: [ { role: 'system', content: systemPrompt }, ...messages ],
          temperature: 0.7,
        }),
      });
    }

    // إذا فشلت المحاولة الثانية أيضاً (الشبكة المحلية تحجب الخدمة)
    if (!response.ok) {
      console.error('❌ فشل الاتصال بخوادم OpenRouter تماماً.');
      // إرجاع رد ذكي من "خبير القهوة" كنص احتياطي محلي
      return NextResponse.json({
        reply: 'عذراً، بسبب قيود الشبكة المحلية (localhost)، لا يمكنني الاتصال بخوادم الذكاء الاصطناعي الآن. لكنني كخبير قهوة، أنصحك بتجربة القهوة اليمنية الأصلية لتميزها بنكهات الشوكولاتة والكراميل! عندما تنشر هذا المتجر على الإنترنت (Vercel)، سأعطيك إجابات علمية دقيقة حول أي نوع بن في العالم.'
      });
    }

    const data = await response.json();
    return NextResponse.json({ reply: data.choices[0].message.content });

  } catch (error: any) {
    console.error('❌ خطأ مفاجئ في الخادم:', error.message);
    // نص احتياطي ذكي عند حدوث خطأ غير متوقع
    return NextResponse.json({ 
      reply: 'عذراً، حدث عطل فني. لكنني كخبير قهوة، أذكرك بأن القهوة المختصة تُفضل عند درجة حرارة 93 درجة مئوية لاستخلاص أفضل النكهات!' 
    });
  }
}