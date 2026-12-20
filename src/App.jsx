import { useEffect, useState } from "react";
import styles from "./App.module.css";
import Navbar from "./components/Navbar.jsx";
import Section from "./components/Section.jsx";
import FeatureCard from "./components/FeatureCard.jsx";
import CategoryFilter from "./components/CategoryFilter.jsx";
import ProductCard from "./components/ProductCard.jsx";
import TestimonialCard from "./components/TestimonialCard.jsx";
import SubscriptionBanner from "./components/SubscriptionBanner.jsx";
import Footer from "./components/Footer.jsx";
import { navbarData } from "./data/navbar.js";
import { initialFeatures } from "./data/features.js";
import { categories, initialProducts } from "./data/products.js";
import { initialTestimonials } from "./data/testimonials.js";
import { subscriptionPlan } from "./data/subscription.js";
import { footerData } from "./data/footer.js";

const ORDER_STORAGE_KEY = "cafetal_order";
const BASE_TITLE = "CAFETAL — Café de Especialidad";

const App = () => {
  const [expandedFeatureId, setExpandedFeatureId] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [order, setOrder] = useState(() => {
    try {
      const saved = window.localStorage.getItem(ORDER_STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [isSubscribed, setIsSubscribed] = useState(false);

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

  const handleToggleSubscription = () => {
    setIsSubscribed((prev) => !prev);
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

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order));
    } catch {
      // Ignora errores de almacenamiento en modo privado o sin cuota
    }
  }, [order]);

  useEffect(() => {
    document.title =
      orderCount > 0 ? `CAFETAL · ${orderCount} en tu pedido` : BASE_TITLE;

    return () => {
      document.title = BASE_TITLE;
    };
  }, [orderCount]);

  return (
    <>
      <Navbar
        navbar={navbarData}
        orderCount={orderCount}
        orderTotal={orderTotal}
        onClearOrder={handleClearOrder}
      />

      <main id="inicio">
        <h1 className={styles.pageTitle}>CAFETAL — Café de Especialidad</h1>

        <div id="catalogo" className={styles.anchorSection}>
          <Section
            eyebrow="Catálogo de temporada"
            title="Nuestros cafés recién tostados"
          >
            <div className={styles.catalogToolbar}>
              <CategoryFilter
                categories={categories}
                selected={selectedCategory}
                onSelect={setSelectedCategory}
              />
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
        </div>

        <div id="origen" className={styles.anchorSection}>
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
        </div>

        <Section eyebrow="Detalle activo" title="Ficha seleccionada">
          <p aria-live="polite">
            {selectedFeature ? (
              <>
                <strong>{selectedFeature.title}:</strong>{" "}
                {selectedFeature.details}
              </>
            ) : (
              "Selecciona «Ver especificaciones» en cualquier ficha para consultar su detalle."
            )}
          </p>
        </Section>

        <div id="testimonios" className={styles.anchorSection}>
          <Section
            eyebrow="Comunidad CAFETAL"
            title="Lo que dicen nuestros clientes"
          >
            {initialTestimonials.map((testimonial) => (
              <TestimonialCard
                key={testimonial.id}
                testimonial={testimonial}
              />
            ))}
          </Section>
        </div>

        <SubscriptionBanner
          plan={subscriptionPlan}
          subscribed={isSubscribed}
          onSubscribe={handleToggleSubscription}
        />
      </main>

      <Footer footer={footerData} />
    </>
  );
};

export default App;
