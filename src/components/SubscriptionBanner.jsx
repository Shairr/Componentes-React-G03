import { useId } from "react";
import styles from "./SubscriptionBanner.module.css";

const SubscriptionBanner = ({ plan, subscribed = false, onSubscribe }) => {
  const titleId = useId();

  if (!plan) {
    return null;
  }

  const numericPrice = Number(plan.price);
  const formattedPrice = Number.isNaN(numericPrice)
    ? `$${plan.price}`
    : `$${numericPrice.toFixed(2)}`;

  const buttonClasses = [
    styles.ctaButton,
    subscribed ? styles.ctaButtonSubscribed : "",
  ]
    .filter(Boolean)
    .join(" ");

  const statusClasses = [
    styles.statusMessage,
    subscribed ? styles.statusMessageActive : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      id="suscripcion"
      className={styles.banner}
      aria-labelledby={titleId}
    >
      <div className={styles.copy}>
        {plan.eyebrow && <p className={styles.eyebrow}>{plan.eyebrow}</p>}

        <h2 id={titleId} className={styles.heading}>
          {plan.heading}
        </h2>

        {plan.description && (
          <p className={styles.description}>{plan.description}</p>
        )}

        <p className={statusClasses} role="status" aria-live="polite">
          {subscribed ? plan.activeMessage : plan.inactiveMessage}
        </p>
      </div>

      <div className={styles.actionBox}>
        {plan.priceLabel && (
          <p className={styles.priceLabel}>{plan.priceLabel}</p>
        )}

        <p className={styles.price}>
          {formattedPrice} / {plan.period}
        </p>

        <button
          type="button"
          className={buttonClasses}
          aria-pressed={subscribed}
          aria-label={
            subscribed
              ? `${plan.subscribedCtaLabel} de ${plan.heading}`
              : `${plan.ctaLabel}, desde ${formattedPrice} por ${plan.period}`
          }
          onClick={() => onSubscribe?.(plan)}
        >
          {subscribed ? (
            plan.subscribedCtaLabel
          ) : (
            <>
              {plan.ctaLabel} <span aria-hidden="true">→</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
};

export default SubscriptionBanner;
