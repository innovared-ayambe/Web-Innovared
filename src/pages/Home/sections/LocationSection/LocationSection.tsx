import styles from './LocationSection.module.css';

const locationAddress =
  'Av. Natalia Jarrín (a media cuadra al sur de la calle Venezuela y Parque Rubén Rodríguez), Cayambe, Pichincha, Ecuador';

export function LocationSection() {
  return (
    <section className={styles.locationSection} aria-labelledby="location-title">
      <div className={styles.container}>
        <div className={styles.details}>
          <p className={styles.eyebrow}>VISÍTANOS</p>
          <h2 className={styles.title} id="location-title">
            Nuestra Nueva Ubicación en Cayambe
          </h2>
          <p className={styles.description}>
            Estamos listos para atenderte en nuestro local o coordinar una visita técnica a tu
            domicilio o empresa.
          </p>

          <div className={styles.infoCard}>
            <div className={styles.infoItem}>
              <span className={styles.icon} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                  />
                  <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </span>
              <div>
                <h3 className={styles.infoTitle}>Dirección</h3>
                <p className={styles.infoText}>
                  {locationAddress}
                </p>
              </div>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.icon} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
                  <path
                    d="M12 7v5l3.5 2"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                  />
                </svg>
              </span>
              <div>
                <h3 className={styles.infoTitle}>Horarios de Atención</h3>
                <p className={styles.infoText}>Lunes a Viernes: 08:30 - 18:00</p>
                <p className={styles.infoText}>Sábados: 09:00 - 13:00</p>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.mapWrapper}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3989.8175016142263!2d-78.1501370250358!3d0.03670549996293647!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMMKwMDInMTIuMSJOIDc4wrAwOCc1MS4yIlc!5e0!3m2!1sen!2sec!4v1796745951001!5m2!1sen!2sec"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            title="Ubicación de InnovaRed en Cayambe"
          />
        </div>
      </div>
    </section>
  );
}
