'use client';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ChatPage() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'مرحباً يا محب القهوة! أنا بارستا صبر الذكي. اسألني عن أي شيء عن البن الصبري.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;
    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', { 
        method: 'POST', 
        body: JSON.stringify({ messages: [...messages, userMessage] }) 
      });
      
      if (!res.ok) throw new Error('فشل الاتصال');
      const data = await res.json();
      
      setMessages(prev => [...prev, { role: 'assistant', content: data.reply || 'عذراً، حدث خطأ.' }]);
    } catch (error) {
      // ✅ حل الطوارئ الذكي: إذا فشل الاتصال، نعطي ردوداً وهمية عن القهوة بشكل عام
      const fallbackReplies = [
        'بما أنني غير متصل بشبكة الذكاء الاصطناعي حالياً، دعني أخبرك معلومة قيمة: القهوة اليمنية (بن صبر) تشتهر بنكهاتها الفريدة من الشوكولاتة والفواكه المجففة.',
        'حتى في وضع عدم الاتصال، أستطيع أن أخبرك أن أفضل طريقة لتحضير القهوة المختصة هي عبر تقنية V60، حيث تبرز نكهات البن بوضوح.',
        'جبل صبر في اليمن ينتج قهوة من أعلى المستويات. الفرق بين تحميصها الخفيف والغامق يكمن في حموضتها ومرارتها.',
        'القهوة المختصة مثل اليمنية أو الإثيوبية تختلف بشكل كبير حسب التربة وطريقة التجفيف. اسألني مرة أخرى عندما نكون متصلين!'
      ];
      const randomFallback = fallbackReplies[Math.floor(Math.random() * fallbackReplies.length)];
      
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: randomFallback
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-lightBeige pt-24 pb-6 px-4 flex flex-col items-center">
      <div className="w-full max-w-2xl flex flex-col h-[75vh] bg-white/50 backdrop-blur-xl rounded-3xl border border-white/40 shadow-2xl overflow-hidden">
        <div className="p-5 border-b border-brand-beige/50 bg-brand-darkBrown/5 flex items-center justify-between backdrop-blur-sm">
          <div className="flex items-center gap-3"><span className="text-2xl">☕</span><h2 className="text-xl font-arabic font-bold text-brand-darkBrown">باريستا صبر الذكي</h2></div>
          <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-lg shadow-green-500/50"></span>
        </div>
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <AnimatePresence>
            {messages.map((msg, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-2xl shadow-sm backdrop-blur-sm font-arabic leading-relaxed ${msg.role === 'user' ? 'bg-brand-gold text-white' : 'bg-white/90 text-brand-darkBrown border border-brand-beige'}`}>{msg.content}</div>
              </motion.div>
            ))}
            {isLoading && <div className="flex justify-start"><div className="bg-white/90 border border-brand-beige p-4 rounded-2xl text-brand-accent font-arabic flex gap-2"><span className="animate-pulse">جاري البحث في موسوعة القهوة...</span></div></div>}
            <div ref={messagesEndRef} />
          </AnimatePresence>
        </div>
        <div className="p-4 border-t border-brand-beige/50 bg-white/40 backdrop-blur-sm">
          <div className="flex gap-2">
            <input 
              value={input} 
              onChange={(e) => setInput(e.target.value)} 
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              className="flex-1 bg-white/80 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-brand-gold font-arabic placeholder:text-brand-accent/60 border border-brand-beige/50 shadow-sm"
              placeholder="اسأل الباريستا عن أي شيء عن القهوة..." 
            />
            <button 
              onClick={sendMessage} 
              disabled={isLoading}
              className={`bg-brand-darkBrown text-white p-3 rounded-xl hover:bg-brand-gold transition-colors px-6 font-arabic shadow-md hover:shadow-lg ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              إرسال
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}