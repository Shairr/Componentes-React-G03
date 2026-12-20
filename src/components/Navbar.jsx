import styles from "./Navbar.module.css";

const Navbar = ({ navbar, orderCount = 0, orderTotal = 0, onClearOrder }) => {
  if (!navbar) {
    return null;
  }

  const formattedTotal = Number(orderTotal).toFixed(2);
  const itemLabel = orderCount === 1 ? "café" : "cafés";

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a
          href={navbar.homeHref || "#inicio"}
          className={styles.brand}
          aria-label={navbar.homeAriaLabel || navbar.brand}
        >
          {navbar.brand}
        </a>

        <nav
          className={styles.nav}
          aria-label={navbar.navAriaLabel || "Navegación principal"}
        >
          <ul className={styles.navList}>
            {navbar.links?.map((link) => (
              <li key={link.id}>
                <a href={link.href} className={styles.navLink}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.orderControls}>
          <p className={styles.orderBadge} role="status" aria-live="polite">
            {orderCount === 0
              ? "Tu pedido está vacío (0)"
              : `Pedido: ${orderCount} ${itemLabel} · $${formattedTotal}`}
          </p>

          <button
            type="button"
            className={styles.clearButton}
            onClick={onClearOrder}
            disabled={orderCount === 0}
            aria-label="Vaciar pedido actual"
          >
            Vaciar pedido
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
