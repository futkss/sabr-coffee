'use client';

export default function UploadSection({ products }: { products: any[] }) {
  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // جلب معرف المنتج من القائمة المنسدلة
    const productId = (document.getElementById("productSelect") as HTMLSelectElement).value;
    
    const formData = new FormData();
    formData.append("file", file);
    formData.append("productId", productId);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();

      if (data.url) {
        // حفظ الرابط في قاعدة البيانات
        await fetch(`/api/update-product-image`, {
          method: "POST",
          body: JSON.stringify({ productId, imageUrl: data.url }),
          headers: { "Content-Type": "application/json" }
        });
        alert("✅ تم رفع الصورة بنجاح! حدث الصفحة لتراها.");
        window.location.reload(); // إعادة تحميل الصفحة لعرض الصورة فوراً
      } else {
        alert("❌ فشل الرفع: " + (data.error || "خطأ غير معروف"));
      }
    } catch (err) {
      alert("❌ حدث خطأ في الاتصال بالخادم.");
    }
  };

  return (
    <div className="flex gap-4 items-center flex-wrap">
      <select id="productSelect" className="bg-white border border-brand-beige rounded-lg p-2 font-arabic outline-none">
        {products.map((p) => (
          <option key={p.id} value={p.id}>{p.name}</option>
        ))}
      </select>

      <input
        type="file"
        id="fileUpload"
        accept="image/*"
        className="hidden"
        onChange={handleUpload}
      />
      <label htmlFor="fileUpload" className="bg-brand-darkBrown text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-brand-gold transition-colors font-arabic shadow-md inline-block">
        📁 اختر صورة
      </label>
    </div>
  );
}