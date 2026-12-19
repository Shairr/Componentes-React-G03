import { useId } from "react";
import styles from "./Footer.module.css";

const Footer = ({ footer }) => {
  const navTitleId = useId();

  if (!footer) {
    return null;
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.columns}>
          <div className={styles.brandColumn}>
            <p className={styles.brand}>{footer.brand}</p>
            {footer.tagline && (
              <p className={styles.tagline}>{footer.tagline}</p>
            )}
          </div>

          {footer.navigation && (
            <nav className={styles.column} aria-labelledby={navTitleId}>
              <h2 id={navTitleId} className={styles.columnTitle}>
                {footer.navigation.title}
              </h2>
              <ul className={styles.list}>
                {footer.navigation.links.map((link) => (
                  <li key={link.id} className={styles.listItem}>
                    <a className={styles.link} href={link.href}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {footer.columns?.map((column) => (
            <div key={column.id} className={styles.column}>
              <h2 className={styles.columnTitle}>{column.title}</h2>
              <ul className={styles.list}>
                {column.items.map((item) => (
                  <li key={item.id} className={styles.listItem}>
                    {item.href ? (
                      <a className={styles.link} href={item.href}>
                        {item.text}
                      </a>
                    ) : (
                      item.text
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={styles.bottomBar}>
          <div className={styles.meta}>
            {footer.copyright && (
              <p className={styles.copyright}>{footer.copyright}</p>
            )}

            {footer.teamMembers?.length > 0 && (
              <div className={styles.team}>
                {footer.teamLabel && (
                  <span className={styles.teamLabel}>{footer.teamLabel}:</span>
                )}
                <ul className={styles.teamList}>
                  {footer.teamMembers.map((member) => (
                    <li key={member.id} className={styles.teamItem}>
                      {member.name}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {footer.legalItems?.length > 0 && (
            <ul className={styles.legalList} aria-label="Información legal">
              {footer.legalItems.map((item) => (
                <li key={item.id} className={styles.legalItem}>
                  {item.text}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
