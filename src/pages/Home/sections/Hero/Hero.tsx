import styles from './Hero.module.css';

export function Hero() {
  return (
    <section className={styles.hero} id="inicio" aria-labelledby="hero-title">
      <div className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.title} id="hero-title">
            Impulsamos tu negocio con{' '}
            <span className={styles.highlight}>Redes Inteligentes</span> y Tecnología
          </h1>
          <p className={styles.tagline}>
            <span className={styles.taglineText}>
              NUEVA TECNOLOGÍA EN TUS MANOS
            </span>
          </p>
          <p className={styles.description}>
            InnovaRed ofrece soluciones tecnológicas integrales para hogares, comercios, empresas,
            instituciones y florícolas en Cayambe: instalaciones, redes, soporte técnico y diseño
            web para resolver necesidades cotidianas y productivas.
          </p>
          <div className={styles.ctaGroup}>
            <a
              className={styles.primaryCta}
              href="https://wa.me/0988770026"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg className={styles.whatsappIcon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M20.1 11.8a8.1 8.1 0 0 1-12 7.1L4 20l1.1-4a8.1 8.1 0 1 1 15-4.2Z" />
                <path d="M8.2 7.8c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4 0 .6l-.5.7c-.2.2-.2.4 0 .6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.3.3.5 0 .4-.2 1.2-.7 1.6-.5.5-1.2.7-2 .6-1.1-.2-2.5-.9-3.8-2.1-1.1-1-2.1-2.5-2.4-3.5-.3-1 .1-1.9.4-2.5Z" />
              </svg>
              Solicitar Cotización
            </a>
            <a className={styles.secondaryCta} href="/catalogo">
              Ver Catálogo
              <svg className={styles.ctaArrow} viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M4.5 10h11m-4.5-4.5 4.5 4.5-4.5 4.5" />
              </svg>
            </a>
          </div>
          <div className={styles.metricsRow} aria-label="Métricas clave">
            <div className={styles.metric}>
              <strong className={styles.metricValue}>24/7</strong>
              <span className={styles.metricLabel}>Monitoreo Móvil</span>
            </div>
            <div className={styles.metric}>
              <strong className={`${styles.metricValue} ${styles.metricHighlight}`}>100%</strong>
              <span className={styles.metricLabel}>Equipos Originales</span>
            </div>
            <div className={styles.metric}>
              <strong className={styles.metricValue}>B2B</strong>
              <span className={styles.metricLabel}>Soporte a Florícolas</span>
            </div>
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.waves} aria-hidden="true">
            <span className={styles.outerWave} />
            <span className={styles.middleWave} />
            <span className={styles.innerWave} />
          </div>
          <img
            className={styles.person}
            src="/hero-persona.png"
            alt="Ilustración de una persona viendo una tablet"
          />
        </div>
      </div>
    </section>
  );
}
