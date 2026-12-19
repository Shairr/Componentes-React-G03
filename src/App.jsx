import { useState } from "react";
import styles from "./App.module.css";
import Section from "./components/Section.jsx";
import FeatureCard from "./components/FeatureCard.jsx";
import CategoryFilter from "./components/CategoryFilter.jsx";
import ProductCard from "./components/ProductCard.jsx";
import { initialFeatures } from "./data/features.js";
import { categories, initialProducts } from "./data/products.js";

const App = () => {
  const [expandedFeatureId, setExpandedFeatureId] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [order, setOrder] = useState([]);

  const handleToggleFeature = (id) => {
    setExpandedFeatureId((prev) => (prev === id ? null : id));
  };

  const handleAddToOrder = (product) => {
    setOrder((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
        },
      ];
    });
  };

  const handleClearOrder = () => {
    setOrder([]);
  };

  const selectedFeature = initialFeatures.find(
    (feature) => feature.id === expandedFeatureId,
  );

  const visibleProducts =
    selectedCategory === "Todos"
      ? initialProducts
      : initialProducts.filter(
          (product) => product.category === selectedCategory,
        );

  const orderCount = order.reduce((acc, item) => acc + item.quantity, 0);
  const orderTotal = order.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  return (
    <main>
      <h1>CAFETAL — Café de Especialidad</h1>

      <Section eyebrow="Catálogo de temporada" title="Nuestros cafés recién tostados">
        <div className={styles.catalogToolbar}>
          <CategoryFilter
            categories={categories}
            selected={selectedCategory}
            onSelect={setSelectedCategory}
          />

          <div className={styles.orderSummary}>
            <p className={styles.orderStatus} aria-live="polite">
              {orderCount === 0
                ? "Tu pedido está vacío."
                : `Pedido: ${orderCount} ${orderCount === 1 ? "café" : "cafés"} · $${orderTotal.toFixed(2)}`}
            </p>
            {orderCount > 0 && (
              <button
                type="button"
                className={styles.clearButton}
                onClick={handleClearOrder}
              >
                Vaciar pedido
              </button>
            )}
          </div>
        </div>

        {visibleProducts.length === 0 ? (
          <p className={styles.emptyState}>
            No hay cafés disponibles en la categoría «{selectedCategory}».
          </p>
        ) : (
          <div className={styles.productGrid}>
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={handleAddToOrder}
              />
            ))}
          </div>
        )}
      </Section>

      <Section eyebrow="Nuestra esencia" title="Origen y especificaciones">
        {initialFeatures.map((feature) => (
          <FeatureCard
            key={feature.id}
            feature={feature}
            isExpanded={expandedFeatureId === feature.id}
            onToggle={handleToggleFeature}
          />
        ))}
      </Section>

      <Section eyebrow="Detalle activo" title="Ficha seleccionada">
        <p aria-live="polite">
          {selectedFeature ? (
            <>
              <strong>{selectedFeature.title}:</strong> {selectedFeature.details}
            </>
          ) : (
            "Selecciona «Ver especificaciones» en cualquier ficha para consultar su detalle."
          )}
        </p>
      </Section>
    </main>
  );
};

export default App;
