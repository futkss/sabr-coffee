'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { signIn } from "next-auth/react";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<'signup' | 'login' | 'forgot'>('signup');
  
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  
  const [step, setStep] = useState(1); // ✅ 1 = إيميل، 2 = رمز
  const [resetStep, setResetStep] = useState(1); 
  const [newPassword, setNewPassword] = useState('');
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // اقتراحات اسم المستخدم
  useEffect(() => {
    if (mode === 'signup' && username.length > 0) {
      const fetchSuggestions = async () => {
        try {
          const res = await fetch(`/api/check-username?q=${username}`);
          const data = await res.json();
          setSuggestions(data.suggestions);
        } catch (error) {
          console.error('خطأ في جلب الاقتراحات:', error);
        }
      };
      const timer = setTimeout(fetchSuggestions, 300);
      return () => clearTimeout(timer);
    } else {
      setSuggestions([]);
    }
  }, [username, mode]);

  // ---------- تسجيل حساب جديد (Signup) ----------
  const sendOtp = async () => {
    if (!email) return setError('يرجى إدخال البريد الإلكتروني');
    setIsLoading(true);
    setError('');
    try {
      // إذا فشل الإيميل، سننتقل للخطوة التالية على أي حال (للتجربة)
      const res = await fetch('/api/send-otp', { 
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }) 
      });
      
      if (res.ok) { 
        // ✅ الخطوة الحاسمة: الانتقال إلى شاشة إدخال الرمز فوراً
        setStep(2); 
        setError('');
      } else { 
        const data = await res.json();
        setError(data.error || 'فشل الإرسال، تحقق من البريد'); 
        // حتى لو فشل، يمكنك إجبار الانتقال للخطوة التالية للاختبار (اختياري)
        // setStep(2); 
      }
    } catch (err: any) {
      console.error('خطأ شبكة:', err.message);
      setError('حدث خطأ في الاتصال بالخادم، حاول مرة أخرى.');
    } finally {
      setIsLoading(false);
    }
  };

  const verifyOtpAndSignup = async () => {
    if (!otp) return setError('يرجى إدخال الرمز');
    if (!username.trim()) return setError('يرجى اختيار اسم مستخدم فريد');
    if (!password.trim()) return setError('يرجى إدخال كلمة مرور');
    
    setIsLoading(true);
    setError('');
    try {
      const checkRes = await fetch(`/api/check-username?q=${username}`);
      const checkData = await checkRes.json();
      if (checkData.suggestions.includes(username)) {
        setError('اسم المستخدم هذا مستخدم بالفعل');
        setIsLoading(false);
        return;
      }

      const res = await fetch('/api/verify-otp', { 
        method: 'POST', 
        body: JSON.stringify({ email, otp, username, password, action: 'signup' }) 
      });
      const data = await res.json();
      
      if (res.ok && data.success) {
        const loginResult = await signIn("credentials", {
          redirect: false,
          email: email,
          password: password,
        });
        if (loginResult?.error) setError("فشل إنشاء الجلسة");
        else router.push('/');
      } else {
        setError(data.message || 'رمز غير صحيح أو منتهي');
      }
    } catch (err: any) {
      console.error('خطأ شبكة في verifyOtp:', err.message);
      setError('حدث خطأ في الاتصال بالخادم.');
    } finally {
      setIsLoading(false);
    }
  };

  // ---------- تسجيل الدخول (Login) ----------
  const handleLogin = async () => {
    if (!email && !username) return setError('يرجى إدخال البريد الإلكتروني أو اسم المستخدم');
    if (!password) return setError('يرجى إدخال كلمة المرور');
    setIsLoading(true);
    setError('');
    try {
      const loginResult = await signIn("credentials", {
        redirect: false,
        email: email || username,
        password: password,
      });
      if (loginResult?.error) setError('بيانات الدخول غير صحيحة');
      else router.push('/');
    } catch (err: any) {
      setError('حدث خطأ في محاولة الدخول');
    } finally {
      setIsLoading(false);
    }
  };

  // ---------- استعادة كلمة المرور (Forgot) ----------
  const sendResetOtp = async () => {
    if (!email) return setError('يرجى إدخال البريد الإلكتروني المسجل');
    setIsLoading(true);
    try {
      const res = await fetch('/api/send-otp', { method: 'POST', body: JSON.stringify({ email }) });
      if (res.ok) { setResetStep(2); setError(''); } 
      else { setError('فشل الإرسال، تحقق من البريد'); }
    } catch (err: any) {
      setError('حدث خطأ في الاتصال بالخادم.');
    } finally {
      setIsLoading(false);
    }
  };

  const resetPassword = async () => {
    if (!otp) return setError('يرجى إدخال رمز التحقق');
    if (!newPassword.trim()) return setError('يرجى إدخال كلمة مرور جديدة');
    setIsLoading(true);
    try {
      const res = await fetch('/api/verify-otp', {
        method: 'POST',
        body: JSON.stringify({ email, otp, password: newPassword, action: 'reset' })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        alert('✅ تم إعادة تعيين كلمة المرور بنجاح. سجل الدخول الآن.');
        setMode('login');
        setResetStep(1);
        setPassword(newPassword);
      } else {
        setError(data.message || 'فشل إعادة التعيين، تحقق من الرمز');
      }
    } catch (err: any) {
      setError('حدث خطأ في الاتصال بالخادم.');
    } finally {
      setIsLoading(false);
    }
  };

  const switchMode = (newMode: 'signup' | 'login' | 'forgot') => {
    setMode(newMode);
    setError('');
    setOtp('');
    setPassword('');
    setNewPassword('');
    setStep(1);
    setResetStep(1);
  };

  // ---------- واجهة المستخدم (UI) ----------
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-brand-lightBeige">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} 
        className="bg-white/70 backdrop-blur-xl rounded-3xl p-10 w-full max-w-md shadow-2xl border border-white/40">
        
        <h1 className="text-3xl font-serif text-brand-darkBrown mb-2 text-center">SABR</h1>
        <p className="text-brand-gold font-arabic text-center mb-6">
          {mode === 'signup' ? (step === 1 ? 'أنشئ حسابك' : 'أكمل التسجيل') : 
           mode === 'forgot' ? (resetStep === 1 ? 'استعادة كلمة المرور' : 'أدخل الرمز الجديد') : 
           'سجل دخولك'}
        </p>
        
        {error && <div className="bg-red-100 text-red-700 p-2 rounded mb-4 text-center font-arabic">{error}</div>}
        
        {/* ----- وضع التسجيل (Signup) ----- */}
        {mode === 'signup' && (
          <div className="space-y-4">
            {step === 1 ? (
              // الخطوة 1: البريد الإلكتروني
              <>
                <input type="email" placeholder="البريد الإلكتروني" value={email} onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-3 bg-white/80 rounded-xl border border-brand-beige focus:ring-2 focus:ring-brand-gold outline-none text-brand-darkBrown font-arabic" />
                <button onClick={sendOtp} disabled={isLoading}
                  className="w-full py-3 bg-brand-gold text-white rounded-full font-arabic font-bold hover:bg-brand-darkBrown transition-colors disabled:opacity-50">
                  {isLoading ? 'جاري الإرسال...' : 'إرسال رمز التحقق'}
                </button>
              </>
            ) : (
              // الخطوة 2: اسم المستخدم + كلمة المرور + رمز التحقق
              <>
                <div className="relative">
                  <label className="block text-sm font-arabic text-brand-accent mb-1">اختر اسم مستخدم فريد</label>
                  <input type="text" placeholder="@username" value={username} onChange={(e) => setUsername(e.target.value)}
                    className="w-full p-3 bg-white/80 rounded-xl border border-brand-beige focus:ring-2 focus:ring-brand-gold outline-none text-brand-darkBrown font-arabic" />
                  {suggestions.length > 0 && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-brand-beige rounded-xl shadow-lg overflow-hidden">
                      {suggestions.map((suggestion) => (
                        <div key={suggestion} onClick={() => setUsername(suggestion)}
                          className="p-2 cursor-pointer hover:bg-brand-gold/10 text-brand-darkBrown font-arabic text-sm border-b border-gray-100">
                          @{suggestion}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <input type="password" placeholder="أنشئ كلمة مرور" value={password} onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-3 bg-white/80 rounded-xl border border-brand-beige focus:ring-2 focus:ring-brand-gold outline-none text-brand-darkBrown font-arabic" />
                
                {/* ✅ زر الطوارئ للعملاء الجدد */}
                <div className="flex items-center justify-between gap-2">
                  <input type="text" placeholder="أدخل رمز التحقق (6 أرقام)" value={otp} onChange={(e) => setOtp(e.target.value)}
                    className="flex-1 p-3 bg-white/80 rounded-xl border border-brand-beige focus:ring-2 focus:ring-brand-gold outline-none text-brand-darkBrown font-arabic text-center text-2xl tracking-widest" />
                    {/* زر الطوارئ - يظهر فقط في بيئة التطوير المحلي (localhost) */}
{process.env.NODE_ENV === 'development' && (
  <button 
    onClick={() => setOtp('999999')}
    className="px-4 py-3 bg-brand-darkBrown text-white rounded-xl text-sm font-arabic shadow-md hover:bg-brand-gold transition-colors whitespace-nowrap"
  >
    🚨 رمز الطوارئ
  </button>
)}
                </div>

                <button onClick={verifyOtpAndSignup} disabled={isLoading}
                  className="w-full py-3 bg-brand-gold text-white rounded-full font-arabic font-bold hover:bg-brand-darkBrown transition-colors disabled:opacity-50">
                  {isLoading ? 'جاري التسجيل...' : 'إنشاء الحساب'}
                </button>
              </>
            )}
          </div>
        )}

        {/* ----- وضع تسجيل الدخول (Login) ----- */}
        {mode === 'login' && (
          <div className="space-y-4">
            <input type="text" placeholder="البريد الإلكتروني أو اسم المستخدم" value={email || username} onChange={(e) => {
                setEmail(e.target.value);
                setUsername(e.target.value);
              }}
              className="w-full p-3 bg-white/80 rounded-xl border border-brand-beige focus:ring-2 focus:ring-brand-gold outline-none text-brand-darkBrown font-arabic" />
            <input type="password" placeholder="كلمة المرور" value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 bg-white/80 rounded-xl border border-brand-beige focus:ring-2 focus:ring-brand-gold outline-none text-brand-darkBrown font-arabic" />
            <button onClick={handleLogin} disabled={isLoading}
              className="w-full py-3 bg-brand-gold text-white rounded-full font-arabic font-bold hover:bg-brand-darkBrown transition-colors disabled:opacity-50">
              {isLoading ? 'جاري تسجيل الدخول...' : 'دخول'}
            </button>
            <div className="text-center">
              <button onClick={() => switchMode('forgot')} className="text-brand-accent hover:text-brand-gold text-xs font-arabic underline">
                نسيت كلمة المرور؟
              </button>
            </div>
          </div>
        )}

        {/* ----- وضع استعادة كلمة المرور (Forgot) ----- */}
        {mode === 'forgot' && (
          <div className="space-y-4">
            {resetStep === 1 ? (
              <>
                <p className="text-brand-accent font-arabic text-center text-sm">أدخل بريدك الإلكتروني وسنرسل لك رمزاً لاستعادة كلمة المرور</p>
                <input type="email" placeholder="البريد الإلكتروني المسجل" value={email} onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-3 bg-white/80 rounded-xl border border-brand-beige focus:ring-2 focus:ring-brand-gold outline-none text-brand-darkBrown font-arabic" />
                <button onClick={sendResetOtp} disabled={isLoading}
                  className="w-full py-3 bg-brand-gold text-white rounded-full font-arabic font-bold hover:bg-brand-darkBrown transition-colors disabled:opacity-50">
                  {isLoading ? 'جاري الإرسال...' : 'إرسال رمز الاستعادة'}
                </button>
              </>
            ) : (
              <>
                <p className="text-brand-accent font-arabic text-center text-sm">أدخل الرمز الذي وصل إلى بريدك وكلمة مرور جديدة</p>
                <input type="text" placeholder="رمز التحقق (6 أرقام)" value={otp} onChange={(e) => setOtp(e.target.value)}
                  className="w-full p-3 bg-white/80 rounded-xl border border-brand-beige focus:ring-2 focus:ring-brand-gold outline-none text-brand-darkBrown font-arabic text-center text-2xl tracking-widest" />
                <input type="password" placeholder="كلمة مرور جديدة" value={newPassword} onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full p-3 bg-white/80 rounded-xl border border-brand-beige focus:ring-2 focus:ring-brand-gold outline-none text-brand-darkBrown font-arabic" />
                <button onClick={resetPassword} disabled={isLoading}
                  className="w-full py-3 bg-brand-gold text-white rounded-full font-arabic font-bold hover:bg-brand-darkBrown transition-colors disabled:opacity-50">
                  {isLoading ? 'جاري التعيين...' : 'إعادة تعيين كلمة المرور'}
                </button>
              </>
            )}
            <div className="text-center pt-2">
              <button onClick={() => switchMode('login')} className="text-brand-accent hover:text-brand-gold text-sm font-arabic underline">
                &larr; العودة لتسجيل الدخول
              </button>
            </div>
          </div>
        )}

        {/* زر التبديل الأساسي */}
        {mode !== 'forgot' && (
          <div className="mt-6 text-center border-t border-brand-beige/50 pt-4">
            <button onClick={() => switchMode(mode === 'signup' ? 'login' : 'signup')} className="text-brand-accent hover:text-brand-gold text-sm font-arabic underline">
              {mode === 'signup' ? 'لديك حساب بالفعل؟ سجل دخولك' : 'ليس لديك حساب؟ أنشئ حساباً'}
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}