const sequelize = require('./database');
const Category = require('./category');
const Product = require('./product');

console.log('🌱 Заполняем базу данных садовыми товарами...\n');

async function seed() {
  try {
    // Синхронизируем базу (ОСТОРОЖНО: force: true удалит старые данные!)
    await sequelize.sync({ force: true });
    console.log('✅ База данных создана/очищена');
    
    // Создаем категории
    console.log('\n📁 Создаем категории:');
    
    const gardenCategory = await Category.create({
      title: 'Садовые инструменты',
      image: '/images/garden-tools.jpg'
    });
    console.log('   ✓ Садовые инструменты');
    
    // Создаем товары
    console.log('\n🛒 Добавляем товары:');
    
    const products = [
      {
        title: 'Секач садовый профессиональный',
        price: 1899,
        discont_price: 1599,
        description: 'Профессиональный секач для точной обрезки ветвей до 25 мм',
        image: '/images/secator.jpg',
        categoryId: gardenCategory.id
      },
      {
        title: 'Перчатки садовые прорезиненные',
        price: 599,
        description: 'Защитные перчатки с резиновым покрытием',
        image: '/images/gloves.jpg',
        categoryId: gardenCategory.id
      },
      {
        title: 'Воздуховод для теплицы 5м',
        price: 3499,
        discont_price: 2999,
        description: 'Гибкий вентиляционный воздуховод с армированием',
        image: '/images/air-duct.jpg',
        categoryId: gardenCategory.id
      },
      {
        title: 'Лопата штыковая из нержавеющей стали',
        price: 2299,
        description: 'Прочная лопата для тяжелых грунтов',
        image: '/images/shovel.jpg',
        categoryId: gardenCategory.id
      },
      {
        title: 'Вилы садовые 4-зубые',
        price: 1799,
        description: 'Вилы для перекопки грунта и компоста',
        image: '/images/pitchfork.jpg',
        categoryId: gardenCategory.id
      },
      {
        title: 'Веревка полипропиленовая 10мм × 50м',
        price: 899,
        description: 'Прочная веревка для подвязки растений',
        image: '/images/rope.jpg',
        categoryId: gardenCategory.id
      },
      {
        title: 'Термометр почвенный цифровой',
        price: 1299,
        discont_price: 1099,
        description: 'Электронный термометр с щупом 30см',
        image: '/images/thermometer.jpg',
        categoryId: gardenCategory.id
      }
    ];
    
    // Добавляем все товары
    for (const product of products) {
      await Product.create(product);
      console.log(`   ✓ ${product.title} - ${product.price}₽`);
    }
    
    // Подсчитываем итоги
    const totalProducts = await Product.count();
    const totalCategories = await Category.count();
    
    console.log('\n═══════════════════════════════════════════');
    console.log('🎉 БАЗА ДАННЫХ ЗАПОЛНЕНА!');
    console.log('═══════════════════════════════════════════');
    console.log(`📊 Категорий: ${totalCategories}`);
    console.log(`📊 Товаров: ${totalProducts}`);
    console.log('═══════════════════════════════════════════');
    
    // Показываем что добавили
    console.log('\n📋 Добавленные товары:');
    const allProducts = await Product.findAll({
      include: [{ model: Category, as: 'category' }]
    });
    
    allProducts.forEach(p => {
      const priceInfo = p.discont_price 
        ? `${p.discont_price}₽ (скидка с ${p.price}₽)`
        : `${p.price}₽`;
      console.log(`   • ${p.title} - ${priceInfo}`);
    });
    
    console.log('\n✅ Готово! База данных: database.sqlite');
    
  } catch (error) {
    console.error('\n❌ ОШИБКА:', error.message);
    console.error('Подробности:', error);
  } finally {
    // Даем время на завершение операций
    setTimeout(() => {
      console.log('\n🔌 Завершение работы...');
      process.exit(0);
    }, 1000);
  }
}

// Запускаем
seed();