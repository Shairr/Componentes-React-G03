import { useId } from "react";
import styles from "./Section.module.css";

const Section = ({ title, eyebrow, children }) => {
  const titleId = useId();

  return (
    <section className={styles.section} aria-labelledby={titleId}>
      <div className={styles.header}>
        {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>
      </div>
      <div className={styles.content}>{children}</div>
    </section>
  );
};

export default Section;
