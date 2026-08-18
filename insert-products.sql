INSERT INTO Product (id, name, description, price, stock, roastLevel, origin, flavorNotes, brewingMethods, categoryId, imageUrl, isSabrSpecial) 
VALUES (lower(hex(randomblob(16))), 'بن صبر (كيس صغير)', 'قهوة جبل صبر الأصلية، نكهات شوكولاتة وكراميل', 3000, 50, 'متوسط', 'جبل صبر - تعز', '["شوكولاتة", "كراميل", "جوز"]', '["V60", "Chemex"]', '', '/uploads/small.jpeg', 1);

INSERT INTO Product (id, name, description, price, stock, roastLevel, origin, flavorNotes, brewingMethods, categoryId, imageUrl, isSabrSpecial) 
VALUES (lower(hex(randomblob(16))), 'بن صبر (كيس كبير)', 'قهوة جبل صبر الأصلية، نكهات شوكولاتة وكراميل وجوز، حجم عائلي', 5000, 50, 'متوسط', 'جبل صبر - تعز', '["شوكولاتة", "كراميل", "جوز"]', '["V60", "Chemex"]', '', '/uploads/big.jpeg', 1);