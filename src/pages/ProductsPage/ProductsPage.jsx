import BlockHeader from "../../components/BlockHeader/BlockHeader";
import styles from './ProductsPage.module.css';
import { useGetAllProductsQuery } from "../../store/api/productApi";
import { useState } from "react";
import ProductCard from '../../components/ProductCard/ProductCard';

const ProductsPage = () => {
  const { data: products = [], isLoading, error } = useGetAllProductsQuery();

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [showDiscounted, setShowDiscounted] = useState(false);
  const [sortOrder, setSortOrder] = useState("asc");

  const resetFilters = () => {
    setMinPrice("");
    setMaxPrice("");
    setShowDiscounted(false);
    setSortOrder("asc");
  };

  // Фильтрация товаров
  const filteredProducts = products.filter((product) => {
    const price = product.discont_price || product.price;
    const minPriceFilter = minPrice === "" || price >= Number(minPrice);
    const maxPriceFilter = maxPrice === "" || price <= Number(maxPrice);
    const discountFilter = !showDiscounted || product.discont_price !== null;

    return minPriceFilter && maxPriceFilter && discountFilter;
  });

  // Сортировка товаров
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const priceA = a.discont_price || a.price;
    const priceB = b.discont_price || b.price;

    return sortOrder === "asc" ? priceA - priceB : priceB - priceA;
  });

  // Формирование полного URL для изображений
  const getImageUrl = (imagePath) => {
    if (!imagePath) return 'https://via.placeholder.com/300x200/CCCCCC/666666?text=Нет+изображения';
    
    // Если путь уже полный URL
    if (imagePath.startsWith('http')) return imagePath;
    
    // Если путь начинается с /images
    if (imagePath.startsWith('/images')) {
      return `http://localhost:3333${imagePath}`;
    }
    
    // Если путь без слеша в начале
    return `http://localhost:3333/images/${imagePath}`;
  };

  if (isLoading) {
    return (
      <div className={styles.category}>
        <BlockHeader title="All Products" />
        <div className={styles.loading}>Загрузка товаров...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.category}>
        <BlockHeader title="All Products" />
        <div className={styles.error}>Ошибка загрузки товаров</div>
      </div>
    );
  }

  return (
    <div className={styles.category}>
      <BlockHeader title="All Products" />

      {/* Панель фильтров */}
      <div className={styles.sort}>
        <div className={styles.filterPrice}>
          <p>Price</p>
          <input
            placeholder="from"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            maxLength={6}
            type="number"
            min="0"
          />
          <input
            type="number"
            maxLength={6}
            placeholder="to"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            min="0"
          />
        </div>

        <div className={styles.filterDiscount}>
          <p>Discounted items</p>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={showDiscounted}
              onChange={(e) => setShowDiscounted(e.target.checked)}
            />
            <span className={styles.checkmark}></span>
          </label>
        </div>

        <div className={styles.sorted}>
          <p>Sorted</p>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="asc">По возрастанию цены</option>
            <option value="desc">По убыванию цены</option>
          </select>
        </div>

        <button className={styles.resetFilters} onClick={resetFilters}>
          Сбросить фильтры
        </button>
      </div>

      {/* Список товаров */}
      <div className={styles.productsList}>
        {sortedProducts.length === 0 ? (
          <div className={styles.noProducts}>
            <p>Товары не найдены. Попробуйте изменить фильтры.</p>
            <button onClick={resetFilters}>Сбросить фильтры</button>
          </div>
        ) : (
          sortedProducts.map((product) => (
            <ProductCard
              key={product.id}
              img={getImageUrl(product.image)}
              discount={product.discont_price}
              price={product.price}
              title={product.title}
              id={product.id}
              description={product.description}
            />
          ))
        )}
      </div>

      {/* Информация о количестве */}
      <div className={styles.productsInfo}>
        <p>Найдено товаров: {sortedProducts.length} из {products.length}</p>
      </div>
    </div>
  );
};

export default ProductsPage;