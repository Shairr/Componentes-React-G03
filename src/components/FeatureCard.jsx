import { useId } from "react";
import styles from "./FeatureCard.module.css";

const FeatureCard = ({ feature, isExpanded, onToggle }) => {
  const titleId = useId();

  return (
    <article className={styles.card} aria-labelledby={titleId}>
      <span className={styles.badgePill}>{feature.badge}</span>

      <h3 id={titleId} className={styles.title}>
        {feature.title}
      </h3>

      <p className={styles.description}>{feature.description}</p>

      {isExpanded && (
        <p className={styles.details} aria-live="polite">
          {feature.details}
        </p>
      )}

      <button
        type="button"
        className={styles.toggleButton}
        aria-expanded={isExpanded}
        aria-label={`${isExpanded ? "Ocultar" : "Ver"} especificaciones de ${feature.title}`}
        onClick={() => onToggle(feature.id)}
      >
        {isExpanded ? "Ocultar ficha" : "Ver especificaciones"}
      </button>
    </article>
  );
};

export default FeatureCard;
