const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function updateImage() {
  try {
    const updatedProduct = await prisma.product.update({
      where: { name: 'بن صبر (درجة أولى)' },
      data: { imageUrl: '/uploads/product-sabr.jpeg' },
    });
    console.log('✅ تم تحديث الصورة بنجاح للمنتج:', updatedProduct.name);
  } catch (error) {
    console.error('❌ خطأ في تحديث الصورة:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

updateImage();