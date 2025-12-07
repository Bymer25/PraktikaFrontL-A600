// server.js (в корне проекта)
const express = require('express');
const cors = require('cors');
const path = require('path');
const { Sequelize, DataTypes } = require('sequelize');

// Создаем подключение к базе данных
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite',
  logging: false
});

// Определяем модели
const Category = sequelize.define("category", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    title: DataTypes.TEXT,
    image: DataTypes.TEXT,
});

const Product = sequelize.define("product", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    title: DataTypes.TEXT,
    price: DataTypes.INTEGER,
    discont_price: DataTypes.INTEGER,
    description: DataTypes.TEXT,
    image: DataTypes.TEXT,
    categoryId: DataTypes.INTEGER
});

// Настраиваем связи
Category.hasMany(Product);
Product.belongsTo(Category);

const app = express();
const PORT = 3333;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/images', express.static(path.join(__dirname, 'public/images')));

// Маршруты API
app.get('/api/products/all', async (req, res) => {
    try {
        const products = await Product.findAll();
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/categories/all', async (req, res) => {
    try {
        const categories = await Category.findAll();
        res.json(categories);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/products/:id', async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id);
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ error: 'Товар не найден' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/categories/:id/products', async (req, res) => {
    try {
        const products = await Product.findAll({ 
            where: { categoryId: req.params.id } 
        });
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/products/all', async (req, res) => {
    try {
        const products = await Product.findAll();
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/categories/all', async (req, res) => {
    try {
        const categories = await Category.findAll();
        res.json(categories);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/products/:id', async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id);
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ error: 'Товар не найден' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/categories/:id/products', async (req, res) => {
    try {
        const products = await Product.findAll({ 
            where: { categoryId: req.params.id } 
        });
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/products', async (req, res) => {
    try {
        const products = await Product.findAll();
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/categories', async (req, res) => {
    try {
        const categories = await Category.findAll();
        res.json(categories);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Главная страница API
app.get('/api', (req, res) => {
    res.json({
        message: 'Сервер садового магазина работает!',
        endpoints: [
            '/api/products/all',
            '/api/categories/all',
            '/api/products/:id',
            '/api/categories/:id/products'
        ]
    });
});

// Запуск сервера и инициализация БД
async function startServer() {
    try {
        // Синхронизируем базу данных
        await sequelize.sync({ force: true }); // force: true удалит и создаст таблицы заново
        console.log('✅ База данных синхронизирована');
        
        // Сначала создаем категории
        console.log('📦 Создаем категории...');
        const categories = await Category.bulkCreate([
            { 
                id: 1,
                title: 'Садовый инвентарь', 
                image: '/images/1.jpeg' 
            },
            { 
                id: 2,
                title: 'Средства защиты', 
                image: '/images/2.jpeg' 
            },
            { 
                id: 3,
                title: 'Аксессуары', 
                image: '/images/3.jpeg' 
            },
            { 
                id: 4,
                title: 'Удобрения', 
                image: '/images/4.jpeg' 
            },
            { 
                id: 5,
                title: 'Семена и рассада', 
                image: '/images/5.jpeg' 
            }
        ], { returning: true });
        console.log(`✅ ${categories.length} категорий создано`);
        
        // Затем создаем продукты
        console.log('📦 Создаем товары...');
        const products = await Product.bulkCreate([
            { 
                title: 'Секач садовый профессиональный Fiskars', 
                price: 1899, 
                discont_price: 1599,
                image: '/images/6.jpeg',
                description: 'Профессиональный секач для точной обрезки с эргономичной ручкой',
                categoryId: 1
            },
            { 
                title: 'Перчатки садовые прорезиненные', 
                price: 599, 
                discont_price: null,
                image: '/images/7.jpeg',
                description: 'Защитные перчатки с резиновым покрытием для работы в саду',
                categoryId: 2
            },
            { 
                title: 'Лопата штыковая из стали', 
                price: 2299, 
                discont_price: 1999,
                image: '/images/8.jpeg',
                description: 'Прочная лопата для тяжелых грунтов с деревянной ручкой',
                categoryId: 1
            },
            { 
                title: 'Грабли веерные пластиковые', 
                price: 899, 
                discont_price: 749,
                image: '/images/9.jpeg',
                description: 'Для уборки листьев и травы, регулируемая ширина',
                categoryId: 1
            },
            { 
                title: 'Термометр почвенный цифровой', 
                price: 1299, 
                discont_price: 1099,
                image: '/images/10.jpeg',
                description: 'Цифровой термометр для измерения температуры почвы',
                categoryId: 3
            },
            { 
                title: 'Садовые ножницы для травы', 
                price: 799, 
                discont_price: 649,
                image: '/images/11.jpeg',
                description: 'Острые ножницы для подрезки травы и мелких веток',
                categoryId: 1
            },
            { 
                title: 'Набор садовых инструментов 5 предметов', 
                price: 3499, 
                discont_price: 2999,
                image: '/images/12.jpeg',
                description: 'Полный набор для садовых работ: лопатка, грабли, вилы, секатор, перчатки',
                categoryId: 1
            },
            { 
                title: 'Садовый опрыскиватель 5л', 
                price: 1599, 
                discont_price: 1399,
                image: '/images/13.jpeg',
                description: 'Опрыскиватель для растений с регулируемой струей',
                categoryId: 1
            },
            { 
                title: 'Кепка садовая с защитой от солнца', 
                price: 899, 
                discont_price: 799,
                image: '/images/14.jpeg',
                description: 'Защитная кепка с широкими полями и сеткой от насекомых',
                categoryId: 2
            },
            { 
                title: 'Сапоги резиновые садовые', 
                price: 1499, 
                discont_price: 1299,
                image: '/images/15.jpeg',
                description: 'Высокие резиновые сапоги для работы в сырую погоду',
                categoryId: 2
            },
            { 
                title: 'Универсальное удобрение 1кг', 
                price: 499, 
                discont_price: 399,
                image: '/images/16.jpeg',
                description: 'Комплексное удобрение для всех видов растений',
                categoryId: 4
            },
            { 
                title: 'Набор семян овощей', 
                price: 299, 
                discont_price: 249,
                image: '/images/17.jpeg',
                description: 'Набор из 10 видов популярных овощных культур',
                categoryId: 5
            },
            { 
                title: 'Садовый шланг 20м', 
                price: 1299, 
                discont_price: 1099,
                image: '/images/18.jpeg',
                description: 'Гибкий садовый шланг с распылителем',
                categoryId: 3
            },
            { 
                title: 'Горшок керамический 30см', 
                price: 899, 
                discont_price: 749,
                image: '/images/19.jpeg',
                description: 'Декоративный керамический горшок для цветов',
                categoryId: 3
            },
            { 
                title: 'Садовые качели', 
                price: 8999, 
                discont_price: 7999,
                image: '/images/20.jpeg',
                description: 'Деревянные садовые качели для отдыха',
                categoryId: 3
            },
            { 
                title: 'Мотыга садовая', 
                price: 699, 
                discont_price: 599,
                image: '/images/21.jpeg',
                description: 'Мотыга для прополки и рыхления почвы',
                categoryId: 1
            },
            { 
                title: 'Защитный костюм от насекомых', 
                price: 2499, 
                discont_price: 2199,
                image: '/images/22.jpeg',
                description: 'Полный костюм для защиты от насекомых при работе в саду',
                categoryId: 2
            },
            { 
                title: 'Садовый стул складной', 
                price: 1499, 
                discont_price: 1299,
                image: '/images/23.jpeg',
                description: 'Удобный складной стул для садовых работ',
                categoryId: 3
            },
            { 
                title: 'Ножовка садовая', 
                price: 1299, 
                discont_price: 1099,
                image: '/images/24.jpeg',
                description: 'Ножовка для обрезки толстых веток',
                categoryId: 1
            },
            { 
                title: 'Респиратор садовый', 
                price: 399, 
                discont_price: 349,
                image: '/images/25.jpeg',
                description: 'Респиратор для защиты от пыли и химикатов',
                categoryId: 2
            },
            { 
                title: 'Лейка садовая 10л', 
                price: 799, 
                discont_price: 699,
                image: '/images/26.jpeg',
                description: 'Пластиковая лейка с длинным носиком',
                categoryId: 3
            },
            { 
                title: 'Биогумус 5л', 
                price: 599, 
                discont_price: 499,
                image: '/images/27.jpeg',
                description: 'Органическое удобрение для улучшения почвы',
                categoryId: 4
            },
            { 
                title: 'Рассада томатов 10шт', 
                price: 399, 
                discont_price: 349,
                image: '/images/28.jpeg',
                description: 'Готовая рассада томатов для посадки',
                categoryId: 5
            },
            { 
                title: 'Садовый измельчитель веток', 
                price: 15999, 
                discont_price: 14999,
                image: '/images/29.jpeg',
                description: 'Электрический измельчитель для переработки веток',
                categoryId: 1
            },
            { 
                title: 'Очки защитные садовые', 
                price: 499, 
                discont_price: 449,
                image: '/images/30.jpeg',
                description: 'Защитные очки от солнца и веток',
                categoryId: 2
            },
            { 
                title: 'Садовый столик', 
                price: 4999, 
                discont_price: 4499,
                image: '/images/31.jpeg',
                description: 'Столик для садовой мебели из дерева',
                categoryId: 3
            },
            { 
                title: 'Азотное удобрение 1кг', 
                price: 699, 
                discont_price: 599,
                image: '/images/32.jpeg',
                description: 'Удобрение для активного роста растений',
                categoryId: 4
            },
            { 
                title: 'Семена цветов микс', 
                price: 199, 
                discont_price: 169,
                image: '/images/33.jpeg',
                description: 'Набор семян различных цветов для клумбы',
                categoryId: 5
            },
            { 
                title: 'Тачка садовая 80л', 
                price: 3999, 
                discont_price: 3599,
                image: '/images/1.jpeg',
                description: 'Прочная садовая тачка для перевозки грузов',
                categoryId: 1
            },
            { 
                title: 'Набор для полива', 
                price: 1899, 
                discont_price: 1699,
                image: '/images/2.jpeg',
                description: 'Полный набор для полива: шланг, пистолет, насадки',
                categoryId: 3
            }
        ]);
        console.log(`✅ ${products.length} товаров создано`);
        
        // Запускаем сервер
        app.listen(PORT, () => {
            console.log(`\n🚀 Сервер запущен на http://localhost:${PORT}`);
            console.log(`📊 API доступно:`);
            console.log(`   • http://localhost:${PORT}/api/products/all`);
            console.log(`   • http://localhost:${PORT}/api/categories/all`);
            console.log(`   • http://localhost:${PORT}/api/products/1`);
            console.log(`   • http://localhost:${PORT}/api/categories/1/products`);
            console.log(`\n📊 Статистика базы данных:`);
            console.log(`   • Категорий: ${categories.length}`);
            console.log(`   • Товаров: ${products.length}`);
            console.log(`\n📸 Статические файлы: ${path.join(__dirname, 'public/images')}`);
        });
    } catch (error) {
        console.error('❌ Ошибка запуска сервера:', error);
    }
}

startServer();