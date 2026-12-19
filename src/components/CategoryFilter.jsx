import styles from "./CategoryFilter.module.css";

const CategoryFilter = ({ categories, selected, onSelect }) => {
  return (
    <div
      className={styles.filters}
      role="group"
      aria-label="Filtrar cafés por categoría"
    >
      {categories.map((category) => {
        const isActive = selected === category;

        return (
          <button
            key={category}
            type="button"
            className={
              isActive ? `${styles.pill} ${styles.pillActive}` : styles.pill
            }
            aria-pressed={isActive}
            onClick={() => onSelect(category)}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
};

export default CategoryFilter;
