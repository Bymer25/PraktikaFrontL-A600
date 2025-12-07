import BlockHeader from "../../components/BlockHeader/BlockHeader";
import styles from "./CategoriesPage.module.css";
import { useGetAllCategoriesQuery } from "../../store/api/categoryApi";
import { useNavigate } from "react-router";

const Categories = () => {
  const navigate = useNavigate();
  const { data: categories } = useGetAllCategoriesQuery();

  // Массив с URL картинок для верхнего блока
  const topImages = [
    "https://images.unsplash.com/photo-1558769132-cb1ceed96863?w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?w-800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=800&auto=format&fit=crop",
  ];

  return (
    <div className={styles.categories}>
      {/* Блок с 4 картинками */}
      <div className={styles.topImages}>
        {topImages.map((img, index) => (
          <div
            key={index}
            className={styles.topImageCard}
            onClick={() => navigate(`/categories/${index + 1}`)} // Пример навигации
          >
            <img src={img} alt={`Category ${index + 1}`} />
          </div>
        ))}
      </div>

      <BlockHeader title="Categories" />

      <div className={styles.cards}>
        {categories?.map((card) => (
          <div
            key={card.id}
            className={styles.categorieCard}
            onClick={() => navigate(`/categories/${card.id}`)}
          >
            <div className={styles.img}>
              <img
                src={`http://localhost:3333${card.image}`}
                className={styles.img}
                alt={card.title}
              />
            </div>
            {card.title}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;