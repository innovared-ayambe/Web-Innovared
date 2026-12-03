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
              Conexión segura • Soporte experto • Presencia digital
            </span>
          </p>
          <p className={styles.description}>
            Brindamos soluciones integrales en instalaciones tecnológicas, redes estructuradas,
            soporte técnico y diseño web con correos corporativos para empresas que buscan
            eficiencia real.
          </p>
          <a className={styles.cta} href="#catalogo">
            <svg
              className={styles.ctaIcon}
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path d="M3 3h5v5H3zM12 3h5v5h-5zM3 12h5v5H3zM12 12h5v5h-5z" />
            </svg>
            Ver catálogo
            <svg
              className={styles.ctaArrow}
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path d="M4.5 10h11m-4.5-4.5 4.5 4.5-4.5 4.5" />
            </svg>
          </a>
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
