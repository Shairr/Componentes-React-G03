import { useId } from "react";
import styles from "./ProductCard.module.css";

function CoffeeBagIllustration() {
  return (
    <svg
      className={styles.illustration}
      viewBox="0 0 96 124"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M16 8H80L85 18H11L16 8Z" fill="#C68642" />
      <rect x="11" y="20" width="74" height="96" rx="12" fill="#2C1A0E" />
      <rect x="24" y="38" width="48" height="58" rx="8" fill="#FAF6F1" />
      <circle cx="48" cy="57" r="12" fill="#C68642" />
      <ellipse
        cx="48"
        cy="57"
        rx="4"
        ry="7"
        transform="rotate(-18 48 57)"
        fill="#2C1A0E"
      />
      <rect x="33" y="76" width="30" height="4" rx="2" fill="#2C1A0E" />
      <rect x="38" y="84" width="20" height="3.5" rx="1.75" fill="#5C524B" />
    </svg>
  );
}

const ProductCard = ({ product, onAdd }) => {
  const titleId = useId();

  if (!product) {
    return null;
  }

  const inStock = product.inStock !== false;
  const numericPrice = Number(product.price);
  const formattedPrice = Number.isNaN(numericPrice)
    ? `$${product.price}`
    : `$${numericPrice.toFixed(2)}`;
  const ratingText =
    typeof product.rating === "number"
      ? product.rating.toFixed(1)
      : product.rating;

  const cardClasses = [
    styles.card,
    product.featured && inStock ? styles.cardFeatured : "",
    !inStock ? styles.cardSoldOut : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={cardClasses} aria-labelledby={titleId}>
      <div className={styles.imageBox}>
        <div className={styles.badgeRow}>
          {product.origin && (
            <span className={styles.originBadge}>{product.origin}</span>
          )}

          {!inStock ? (
            <span className={styles.soldOutBadge}>Agotado</span>
          ) : (
            product.featured && (
              <span className={styles.featuredBadge}>
                <span aria-hidden="true">★</span> Destacado
              </span>
            )
          )}
        </div>

        <div className={styles.previewArea}>
          {product.image ? (
            <img
              className={styles.image}
              src={product.image}
              alt={product.alt || `Empaque de ${product.name}`}
              loading="lazy"
            />
          ) : (
            <CoffeeBagIllustration />
          )}
        </div>
      </div>

      <div className={styles.content}>
        {(product.roast || product.rating != null) && (
          <div className={styles.meta}>
            {product.roast && (
              <span className={styles.roast}>{product.roast}</span>
            )}

            {product.rating != null && (
              <span className={styles.rating}>
                <span className={styles.star} aria-hidden="true">
                  ★
                </span>{" "}
                {ratingText}
                <span className={styles.srOnly}> de 5</span>
                {product.reviews != null && (
                  <>
                    {" "}
                    ({product.reviews}
                    <span className={styles.srOnly}> reseñas</span>)
                  </>
                )}
              </span>
            )}
          </div>
        )}

        <h3 id={titleId} className={styles.title}>
          {product.name}
        </h3>

        {product.notes && <p className={styles.notes}>{product.notes}</p>}

        <div className={styles.footer}>
          <div className={styles.priceBlock}>
            {product.weight && (
              <span className={styles.weight}>{product.weight}</span>
            )}
            <span className={styles.price}>{formattedPrice}</span>
          </div>

          <button
            type="button"
            className={styles.addButton}
            disabled={!inStock}
            aria-label={
              inStock
                ? `Agregar ${product.name} al pedido`
                : `${product.name}, agotado`
            }
            onClick={() => inStock && onAdd?.(product)}
          >
            {inStock ? "Agregar al pedido" : "Agotado"}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
