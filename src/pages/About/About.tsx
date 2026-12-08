import styles from './About.module.css';
import { usePageSEO } from '../../hooks/usePageSEO';

const pillars = [
  {
    title: 'Misión',
    description:
      'Acercar soluciones tecnológicas integrales, confiables y accesibles que mejoren la seguridad, conectividad y productividad de hogares, comercios, empresas, instituciones y florícolas de Cayambe.',
    icon: (
      <>
        <path d="M12 3 19 6v5c0 4.5-3 7.7-7 10-4-2.3-7-5.5-7-10V6l7-3Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
  {
    title: 'Visión',
    description:
      'Ser un referente tecnológico local en Cayambe, reconocido por la calidad del servicio, la innovación y las relaciones de confianza con cada cliente.',
    icon: (
      <>
        <rect x="3.5" y="4" width="7" height="6" rx="1.5" />
        <rect x="13.5" y="4" width="7" height="6" rx="1.5" />
        <rect x="8.5" y="14" width="7" height="6" rx="1.5" />
        <path d="M7 10v2h10v-2m-5 2v2" />
      </>
    ),
  },
  {
    title: 'Valores',
    description:
      'Trabajamos con responsabilidad, honestidad, respeto, compromiso con el cliente, aprendizaje continuo y atención cercana.',
    icon: (
      <>
        <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z" />
      </>
    ),
  },
];

const workSteps = [
  {
    number: '01',
    title: 'Escuchamos tu necesidad',
    description: 'Identificamos el problema, el espacio, el uso esperado y las prioridades.',
  },
  {
    number: '02',
    title: 'Diseñamos la solución',
    description: 'Seleccionamos equipos, tecnología y alcance de acuerdo con el caso.',
  },
  {
    number: '03',
    title: 'Implementamos y configuramos',
    description: 'Realizamos instalación, pruebas, configuración y puesta en marcha.',
  },
  {
    number: '04',
    title: 'Capacitamos y damos soporte',
    description: 'Explicamos el uso del sistema y brindamos acompañamiento posterior.',
  },
];

export function About() {
  usePageSEO(
    'Sobre Nosotros | InnovaRed - Nueva Tecnología en tus Manos',
    'Conoce InnovaRed, equipo tecnológico de Cayambe que integra seguridad, redes, soporte técnico y desarrollo digital para hogares, comercios, empresas, instituciones y florícolas.',
  );

  return (
    <>
      <section className={styles.hero} aria-labelledby="about-title">
        <div className={styles.heroContainer}>
          <div className={styles.heroContent}>
            <p className={styles.heroEyebrow}>DESDE CAYAMBE • PARA TODO EL CANTÓN Y PICHINCHA</p>
            <h1 className={styles.heroTitle} id="about-title">
              <span>La tecnología avanza.</span>
              <span className={styles.titleHighlight}>Tu negocio también.</span>
            </h1>
            <p className={styles.heroDescription}>
              Somos InnovaRed. Conectamos conocimiento técnico y atención cercana para ofrecer
              soluciones tecnológicas integrales a hogares, comercios, empresas, instituciones y
              florícolas en Cayambe. Seguridad, conectividad y desarrollo tecnológico a tu medida.
            </p>
            <a
              className={styles.cta}
              href="https://wa.me/0988770026"
              target="_blank"
              rel="noopener noreferrer"
            >
              Hablar con InnovaRed
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </a>
          </div>

          <div className={styles.visualCard}>
            <div className={styles.visualHeader}>
              <span className={styles.visualLabel}>
                <span className={styles.statusDot} />
                TECNOLOGÍA CON RESPALDO LOCAL
              </span>
              <span className={styles.locationCode}>CAYAMBE • EC</span>
            </div>

            <div className={styles.illustration}>
              <div className={`${styles.orbit} ${styles.orbitOuter}`} />
              <div className={`${styles.orbit} ${styles.orbitInner}`} />
              <svg
                className={styles.technologyGraphic}
                viewBox="0 0 440 300"
                fill="none"
                role="img"
                aria-label="Ilustración de una solución tecnológica conectada y verificada"
              >
                <path className={styles.networkLine} d="M220 72v37m-72 96 37-34m127 34-37-34" />
                <circle className={styles.networkNode} cx="220" cy="68" r="5" />
                <circle className={styles.networkNode} cx="145" cy="209" r="5" />
                <circle className={styles.networkNode} cx="295" cy="209" r="5" />
                <rect className={styles.screenOuter} x="134" y="106" width="172" height="112" rx="14" />
                <rect className={styles.screenInner} x="144" y="116" width="152" height="88" rx="8" />
                <circle className={styles.checkCircle} cx="220" cy="160" r="25" />
                <path className={styles.checkMark} d="m208 160 8 8 17-18" />
                <path className={styles.screenBase} d="M194 218v12m52-12v12m-67 0h82" />
                <path className={styles.supportHeadset} d="M355 139a22 22 0 0 0-44 0v15m44-15v15m-44-2h7v16h-7a5 5 0 0 1-5-5v-6a5 5 0 0 1 5-5Zm44 0h-7v16h7a5 5 0 0 0 5-5v-6a5 5 0 0 0-5-5Zm-5 19c-2 7-8 11-16 11h-7" />
                <circle className={styles.supportDot} cx="331" cy="182" r="3" />
              </svg>
              <div className={styles.locationBadge}>
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                <span>Cayambe</span>
              </div>
              <div className={styles.supportBadge}>
                <span className={styles.supportBadgeIcon}>
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M4 13v-2a8 8 0 0 1 16 0v2m-16 0h3v6H6a2 2 0 0 1-2-2v-4Zm16 0h-3v6h1a2 2 0 0 0 2-2v-4Zm-5 7h-3" />
                  </svg>
                </span>
                Soporte cercano
              </div>
            </div>

            <div className={styles.visualFooter}>
              <p>Personas cerca. Soluciones a tu medida.</p>
              <span>Diagnóstico • Mantenimiento • Asesoría</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.identity} aria-labelledby="identity-title">
        <div className={styles.identityContainer}>
          <p className={styles.processEyebrow}>IDENTIDAD CORPORATIVA</p>
          <h2 className={styles.processTitle} id="identity-title">
            Nuestra esencia
          </h2>

          <div className={styles.pillarsGrid}>
            {pillars.map(({ title, description, icon }) => (
              <article className={styles.pillarCard} key={title}>
                <span className={styles.pillarIcon} aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {icon}
                  </svg>
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.process} aria-labelledby="process-title">
        <div className={styles.processContainer}>
          <div className={styles.processIntro}>
            <p className={styles.processEyebrow}>PROCESO DE TRABAJO</p>
            <h2 className={styles.processTitle} id="process-title">
              Así desarrollamos cada solución
            </h2>
            <p className={styles.processDescription}>
              Seguimos un proceso simple pero técnico para que cada proyecto tenga claridad desde
              el inicio.
            </p>
          </div>

          <ol className={styles.timeline} aria-label="Etapas de nuestro proceso de trabajo">
            {workSteps.map(({ number, title, description }) => (
              <li className={styles.timelineStep} key={number}>
                <span className={styles.stepNumber} aria-hidden="true">
                  {number}
                </span>
                <div className={styles.stepContent}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
