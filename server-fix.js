const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3333;

app.use(cors());
app.use(express.json());

// Раздача статических файлов из папки public
app.use('/images', express.static(path.join(__dirname, 'public/images')));

// Тестовые данные для садового магазина
const products = [
  { 
    id: 1, 
    title: 'Секач садовый профессиональный Fiskars', 
    price: 1899, 
    discont_price: 1599,
    image: '/images/5298941590099398723.jpg', // ← относительный путь
    description: 'Профессиональный секач для точной обрезки',
    categoryId: 1
  },
  { 
    id: 2, 
    title: 'Перчатки садовые прорезиненные', 
    price: 599, 
    discont_price: null,
    image: '/images/5298941590099398725.jpg', // ← относительный путь
    description: 'Защитные перчатки с резиновым покрытием',
    categoryId: 2
  },
  { 
    id: 3, 
    title: 'Лопата штыковая из стали', 
    price: 2299, 
    discont_price: 1999,
    image: '/images/5298941590099398728.jpg', // ← относительный путь
    description: 'Прочная лопата для тяжелых грунтов',
    categoryId: 1
  }
];

const categories = [
  { 
    id: 1, 
    title: 'Садовый инвентарь', 
    image: 'https://via.placeholder.com/400x200/4CAF50/FFFFFF?text=Инвентарь' 
  },
  { 
    id: 2, 
    title: 'Средства защиты', 
    image: 'https://via.placeholder.com/400x200/2196F3/FFFFFF?text=Защита' 
  },
  { 
    id: 3, 
    title: 'Аксессуары', 
    image: '/images/5298941590099398730.jpg' // ← относительный путь
  }
];

// Все маршруты
app.get('/', (req, res) => {
  res.json({ 
    message: 'Сервер садового магазина работает!',
    endpoints: [
      '/products/all',
      '/categories/all',
      '/categories/:id',
      '/products/:id',
      '/category/:id/products'
    ]
  });
});

app.get('/products/all', (req, res) => {
  console.log('✅ Запрос всех товаров');
  res.json(products);
});

app.get('/categories/all', (req, res) => {
  console.log('✅ Запрос всех категорий');
  res.json(categories);
});

app.get('/categories/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const category = categories.find(c => c.id === id);
  if (category) {
    res.json(category);
  } else {
    res.status(404).json({ error: 'Категория не найдена' });
  }
});

app.get('/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ error: 'Товар не найден' });
  }
});

app.get('/category/:id/products', (req, res) => {
  const id = parseInt(req.params.id);
  const categoryProducts = products.filter(p => p.categoryId === id);
  res.json(categoryProducts);
});

app.listen(PORT, () => {
  console.log(`\n🚀 Сервер запущен на http://localhost:${PORT}`);
  console.log(`📁 Доступные маршруты:`);
  console.log(`   • http://localhost:${PORT}/products/all`);
  console.log(`   • http://localhost:${PORT}/categories/all`);
  console.log(`   • http://localhost:${PORT}/category/1/products`);
  console.log(`   • http://localhost:${PORT}/products/1`);
  console.log(`\n📊 Данные:`);
  console.log(`   • Товаров: ${products.length}`);
  console.log(`   • Категорий: ${categories.length}`);
  console.log(`\n📸 Путь к изображениям: ${path.join(__dirname, 'public/images')}`);
});