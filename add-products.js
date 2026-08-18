const { PrismaClient } = require('@prisma/client');
const crypto = require('crypto');

const prisma = new PrismaClient();

async function main() {
  try {
    console.log('جاري إضافة الفئة والمنتجات...');

    // 1. إنشاء الفئة (Category) إذا لم تكن موجودة
    let category = await prisma.category.findFirst({
      where: { name: 'بن صبر' }
    });

    if (!category) {
      category = await prisma.category.create({
        data: { name: 'بن صبر' }
      });
      console.log('✅ تم إنشاء الفئة: بن صبر');
    } else {
      console.log('✅ الفئة موجودة مسبقاً');
    }

    // 2. إضافة منتج الكيس الصغير باستخدام معرف الفئة
    await prisma.product.create({
      data: {
        id: crypto.randomUUID(),
        name: 'بن صبر (كيس صغير)',
        description: 'قهوة جبل صبر الأصلية، نكهات شوكولاتة وكراميل',
        price: 3000,
        stock: 50,
        roastLevel: 'متوسط',
        origin: 'جبل صبر - تعز',
        flavorNotes: ["شوكولاتة", "كراميل", "جوز"],
        brewingMethods: ["V60", "Chemex"],
        imageUrl: '/uploads/small.jpeg',
        isSabrSpecial: true,
        categoryId: category.id // ✅ استخدام معرف الفئة
      }
    });

    // 3. إضافة منتج الكيس الكبير
    await prisma.product.create({
      data: {
        id: crypto.randomUUID(),
        name: 'بن صبر (كيس كبير)',
        description: 'قهوة جبل صبر الأصلية، نكهات شوكولاتة وكراميل وجوز، حجم عائلي',
        price: 5000,
        stock: 50,
        roastLevel: 'متوسط',
        origin: 'جبل صبر - تعز',
        flavorNotes: ["شوكولاتة", "كراميل", "جوز"],
        brewingMethods: ["V60", "Chemex"],
        imageUrl: '/uploads/big.jpeg',
        isSabrSpecial: true,
        categoryId: category.id
      }
    });

    console.log('✅ تم إضافة المنتجات بنجاح! اذهب إلى /menu لتشاهدها.');
  } catch (error) {
    console.error('❌ خطأ في إضافة المنتجات:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

main();