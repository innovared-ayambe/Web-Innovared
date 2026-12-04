import styles from './LocationSection.module.css';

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
                  Cayambe, Pichincha - Ecuador (Nueva dirección céntrica)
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
            src="https://www.google.com/maps?q=Cayambe,+Pichincha,+Ecuador&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Ubicación de Innova Red en Cayambe"
          />
        </div>
      </div>
    </section>
  );
}
