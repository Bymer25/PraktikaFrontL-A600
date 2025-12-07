import React from "react";
import BlockHeader from "../../components/BlockHeader/BlockHeader";
import styles from "./CategoryPage.module.css";
import { useParams } from "react-router-dom";
import { useState } from "react";
import ProductCard from '../../components/ProductCard/ProductCard';
import { useGetAllProductsQuery } from "../../store/api/productApi";

const CategoryPage = () => {
  const { id } = useParams();
  
  // Получаем все продукты
  const { data: allProducts = [], isLoading, error } = useGetAllProductsQuery();
  
  // Фильтруем продукты по categoryId
  const products = React.useMemo(() => {
    if (!allProducts || !Array.isArray(allProducts)) return [];
    return allProducts.filter(product => product.categoryId === Number(id));
  }, [allProducts, id]);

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

  // Применяем фильтры
  const filteredProducts = React.useMemo(() => {
    return products.filter((product) => {
      const price = product.discont_price || product.price;
      const minPriceFilter = minPrice === "" || price >= Number(minPrice);
      const maxPriceFilter = maxPrice === "" || price <= Number(maxPrice);
      const discountFilter = !showDiscounted || product.discont_price !== null;

      return minPriceFilter && maxPriceFilter && discountFilter;
    });
  }, [products, minPrice, maxPrice, showDiscounted]);

  // Сортируем продукты
  const sortedProducts = React.useMemo(() => {
    return [...filteredProducts].sort((a, b) => {
      const priceA = a.discont_price || a.price;
      const priceB = b.discont_price || b.price;
      return sortOrder === "asc" ? priceA - priceB : priceB - priceA;
    });
  }, [filteredProducts, sortOrder]);

  // Функция для получения URL изображения
  const getImageUrl = (imagePath) => {
    if (!imagePath) return 'https://via.placeholder.com/300x200/CCCCCC/666666?text=Нет+изображения';
    if (imagePath.startsWith('http')) return imagePath;
    if (imagePath.startsWith('/images')) return `http://localhost:3333${imagePath}`;
    return `http://localhost:3333/images/${imagePath}`;
  };

  if (isLoading) {
    return (
      <div className={styles.category}>
        <BlockHeader title="Загрузка..." />
        <div className={styles.loading}>Загрузка товаров...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.category}>
        <BlockHeader title="Ошибка" />
        <div className={styles.error}>
          <p>Ошибка загрузки товаров</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.category}>
      <BlockHeader title={`Категория ${id}`} />

      <div className={styles.sort}>
        <div className={styles.filterPrice}>
          <p>Цена</p>
          <input
            placeholder="от"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            maxLength={6}
            type="number"
            min="0"
          />
          <input
            type="number"
            maxLength={6}
            placeholder="до"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            min="0"
          />
        </div>

        <div className={styles.filterDiscount}>
          <p>Со скидкой</p>
          <input
            type="checkbox"
            style={{accentColor: '#339933'}}
            checked={showDiscounted}
            onChange={(e) => setShowDiscounted(e.target.checked)}
          />
        </div>

        <div className={styles.sorted}>
          <p>Сортировка</p>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="asc">По возрастанию цены</option>
            <option value="desc">По убыванию цены</option>
          </select>
        </div>

        <button className={styles.resetFilters} onClick={resetFilters}>
          Сбросить
        </button>
      </div>

      <div className={styles.productsList}>
        {sortedProducts.length === 0 ? (
          <div className={styles.noProducts}>
            <p>В этой категории пока нет товаров</p>
            <button onClick={resetFilters}>Сброс фильтров</button>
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
    </div>
  );
};

export default CategoryPage;