import { useId } from "react";
import styles from "./TestimonialCard.module.css";

const TestimonialCard = ({ testimonial }) => {
  const authorId = useId();

  if (!testimonial) {
    return null;
  }

  const numericRating = Number(testimonial.rating);
  const safeRating = Number.isNaN(numericRating)
    ? 5
    : Math.min(5, Math.max(1, numericRating));
  const fullStars = Math.round(safeRating);
  const starsVisual = "★".repeat(fullStars) + "☆".repeat(5 - fullStars);
  const ratingText = Number.isInteger(safeRating)
    ? String(safeRating)
    : safeRating.toFixed(1);

  return (
    <article className={styles.card} aria-labelledby={authorId}>
      <div className={styles.ratingRow}>
        <span className={styles.stars} aria-hidden="true">
          {starsVisual}
        </span>
        <span className={styles.ratingValue} aria-hidden="true">
          {ratingText} / 5
        </span>
        <span className={styles.srOnly}>
          Calificación de {ratingText} sobre 5 estrellas
        </span>
      </div>

      <blockquote className={styles.quote}>
        <p className={styles.quoteText}>“{testimonial.quote}”</p>
      </blockquote>

      <div className={styles.authorBlock}>
        <h3 id={authorId} className={styles.author}>
          {testimonial.author}
        </h3>
        {(testimonial.role || testimonial.location) && (
          <p className={styles.meta}>
            {[testimonial.role, testimonial.location]
              .filter(Boolean)
              .join(" · ")}
          </p>
        )}
        {testimonial.coffee && (
          <p className={styles.coffee}>Café elegido: {testimonial.coffee}</p>
        )}
      </div>
    </article>
  );
};

export default TestimonialCard;
