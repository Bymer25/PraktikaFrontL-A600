const sequelize = require('./src/store/api/database/src/database');
const Category = require('./src/store/api/database/src/category');
const Product = require('./src/store/api/database/src/product');

async function seedDatabase() {
  try {
    console.log('🚀 Начинаем заполнение базы данных...\n');
    
    // Синхронизация моделей с базой (force: true удалит старые данные!)
    await sequelize.sync({ force: true });
    console.log('✅ База данных синхронизирована');
    
    // 1. Создаем категории
    console.log('\n📂 Создаем категории:');
    
    const gardenCategory = await Category.create({
      title: 'Садовый инвентарь',
      image: 'https://via.placeholder.com/400x200/4CAF50/FFFFFF?text=Садовый+инвентарь'
    });
    console.log(`   ✓ ${gardenCategory.title}`);
    
    const protectionCategory = await Category.create({
      title: 'Средства защиты',
      image: 'https://via.placeholder.com/400x200/2196F3/FFFFFF?text=Средства+защиты'
    });
    console.log(`   ✓ ${protectionCategory.title}`);
    
    const accessoriesCategory = await Category.create({
      title: 'Аксессуары',
      image: 'https://via.placeholder.com/400x200/FF9800/FFFFFF?text=Аксессуары'
    });
    console.log(`   ✓ ${accessoriesCategory.title}`);
    
    // 2. Создаем товары
    console.log('\n🛒 Добавляем товары:');
    
    const products = [
      // Садовый инвентарь
      {
        title: 'Секач садовый профессиональный Fiskars',
        price: 1899,
        discont_price: 1599,
        description: 'Профессиональный секач для точной обрезки ветвей до 25 мм. Эргономичные ручки, прецизионная заточка лезвия.',
        image: 'https://via.placeholder.com/300x200/4CAF50/FFFFFF?text=Секач+Fiskars',
        categoryId: gardenCategory.id
      },
      {
        title: 'Секач прививочный Gardena',
        price: 2499,
        description: 'Специальный секач для прививки плодовых деревьев и кустарников. Создает идеальный срез для быстрого срастания.',
        image: 'https://via.placeholder.com/300x200/4CAF50/FFFFFF?text=Секач+Gardena',
        categoryId: gardenCategory.id
      },
      {
        title: 'Лопата штыковая из стали 45',
        price: 2299,
        discont_price: 1999,
        description: 'Лопата для тяжелых грунтов. Усиленное черенковое крепление, острое закаленное лезвие.',
        image: 'https://via.placeholder.com/300x200/4CAF50/FFFFFF?text=Лопата+штыковая',
        categoryId: gardenCategory.id
      },
      {
        title: 'Лопата совковая алюминиевая',
        price: 1799,
        description: 'Легкая совковая лопата для сыпучих материалов. Алюминиевый черенок, антикоррозийное покрытие.',
        image: 'https://via.placeholder.com/300x200/4CAF50/FFFFFF?text=Лопата+совковая',
        categoryId: gardenCategory.id
      },
      {
        title: 'Вилы садовые 4-зубые с деревянным черенком',
        price: 1899,
        description: 'Вилы для перекопки плотного грунта, перемешивания компоста. Прочные стальные зубья.',
        image: 'https://via.placeholder.com/300x200/4CAF50/FFFFFF?text=Вилы+садовые',
        categoryId: gardenCategory.id
      },
      {
        title: 'Воздуховод переносной для теплиц 5м',
        price: 3499,
        discont_price: 2999,
        description: 'Гибкий воздуховод с армированием для вентиляции теплиц, парников, погребов. Диаметр 300 мм.',
        image: 'https://via.placeholder.com/300x200/4CAF50/FFFFFF?text=Воздуховод',
        categoryId: gardenCategory.id
      },
      
      // Средства защиты
      {
        title: 'Перчатки садовые прорезиненные',
        price: 599,
        description: 'Защитные перчатки с резиновым напылением. Усилены в зоне ладони и пальцев. Размер M, L, XL.',
        image: 'https://via.placeholder.com/300x200/2196F3/FFFFFF?text=Перчатки+прорезиненные',
        categoryId: protectionCategory.id
      },
      {
        title: 'Перчатки с усиленной защитой от порезов',
        price: 899,
        discont_price: 749,
        description: 'Перчатки с кевларовыми вставками для работы с колючими растениями и острыми инструментами.',
        image: 'https://via.placeholder.com/300x200/2196F3/FFFFFF?text=Перчатки+защитные',
        categoryId: protectionCategory.id
      },
      
      // Аксессуары
      {
        title: 'Веревка полипропиленовая садовая 10мм × 50м',
        price: 899,
        description: 'Прочная веревка для подвязки растений, крепления теплиц и парников. Не гниет, не боится влаги.',
        image: 'https://via.placeholder.com/300x200/FF9800/FFFFFF?text=Веревка+садовая',
        categoryId: accessoriesCategory.id
      },
      {
        title: 'Термометр почвенный цифровой с щупом 30см',
        price: 1299,
        discont_price: 1099,
        description: 'Электронный термометр для измерения температуры почвы на разных глубинах. Влагозащищенный дисплей.',
        image: 'https://via.placeholder.com/300x200/FF9800/FFFFFF?text=Термометр+почвенный',
        categoryId: accessoriesCategory.id
      }
    ];
    
    // Добавляем все товары в базу
    for (const productData of products) {
      await Product.create(productData);
      console.log(`   ✓ ${productData.title} - ${productData.price}₽`);
    }
    
    // 3. Выводим итоги
    console.log('\n═══════════════════════════════════════════');
    console.log('🎉 БАЗА ДАННЫХ УСПЕШНО ЗАПОЛНЕНА!');
    console.log('═══════════════════════════════════════════');
    console.log(`📊 Категорий: 3`);
    console.log(`📊 Товаров: ${products.length}`);
    console.log('═══════════════════════════════════════════\n');
    
    // 4. Показываем добавленные товары по категориям
    console.log('📋 Содержимое базы данных:');
    
    // Получаем все категории
    const allCategories = await Category.findAll();
    
    for (const category of allCategories) {
      console.log(`\n📁 ${category.title}:`);
      
      // Получаем товары этой категории
      const categoryProducts = await Product.findAll({
        where: { categoryId: category.id }
      });
      
      categoryProducts.forEach(product => {
        const priceInfo = product.discont_price 
          ? `${product.discont_price}₽ (было ${product.price}₽)`
          : `${product.price}₽`;
        console.log(`   • ${product.title} - ${priceInfo}`);
      });
    }
    
    console.log('\n✅ Готово! Можно запускать приложение.');
    console.log('🌐 Все изображения используют placeholder');
    
  } catch (error) {
    console.error('\n❌ ОШИБКА ПРИ ЗАПОЛНЕНИИ БАЗЫ:');
    console.error(error.message);
    console.error('\nПодробности:', error);
  } finally {
    // Закрываем соединение с базой
    setTimeout(() => {
      sequelize.close();
      console.log('\n🔌 Соединение с базой закрыто.');
      process.exit(0);
    }, 2000);
  }
}

// Запускаем заполнение
seedDatabase();