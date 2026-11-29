import styles from "./BannerPromocion.module.css";

const BannerPromocion = ({bannerPromocion}) => {
  return (
    <section className={styles["ban-prom"]} aria-labelledby={`ban-prom-${bannerPromocion.id}__title`}>

      {/* Imagen del banner*/}
      <div className={styles["ban-prom__img"]}>
        <img src={bannerPromocion.image} alt="" />
      </div>

      {/* Mensaje (Contenido) del banner*/}
      <div className={styles["ban-prom__msg"]}>
        <h3>
          <span className={styles["ban-prom__disc"]}>{bannerPromocion.discount}% de dto. </span>
          <span className={styles["ban-prom__title"]} id={`ban-prom-${bannerPromocion.id}__title`}>{bannerPromocion.title}</span>
        </h3>
        <p>
          <span className={styles["ban-prom__desc"]}>{bannerPromocion.description}</span><br />
          Usa el código: <span className={styles["ban-prom__code"]}>{bannerPromocion.code}</span>
        </p>
        <button type="button">
          <span className={styles["ban-prom__act"]}>{bannerPromocion.action}</span>
        </button>
      </div>

    </section>
  )
}

export default BannerPromocion;
