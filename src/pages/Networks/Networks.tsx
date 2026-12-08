import styles from './Networks.module.css';
import { usePageSEO } from '../../hooks/usePageSEO';

const networkSolutions = [
  {
    title: 'Cableado Estructurado y Racks',
    description:
      'Tendido certificado UTP Cat6/Cat6A, puntos de red para puestos de trabajo, organización de gabinetes, patch panels y etiquetado profesional.',
    checks: ['Ordenamiento físico y rotulado', 'Red lista para crecer'],
    icon: (
      <>
        <circle cx="12" cy="5" r="2.5" />
        <circle cx="5" cy="18" r="2.5" />
        <circle cx="19" cy="18" r="2.5" />
        <path d="m10.7 7.2-4.4 8.6m7-8.6 4.4 8.6M7.5 18h9" />
      </>
    ),
  },
  {
    title: 'Wi-Fi Empresarial y Enlaces',
    description: (
      <>
        Optimización de cobertura inalámbrica sin cortes y enlaces punto a punto con equipos{' '}
        <strong>MikroTik, Ubiquiti y TP-Link</strong> para oficinas, bodegas y florícolas.
      </>
    ),
    checks: ['Cobertura total sin zonas muertas', 'Alta estabilidad multiusuario'],
    icon: (
      <>
        <path d="M5 9.5a11 11 0 0 1 14 0M8 12.5a6.5 6.5 0 0 1 8 0m-5.3 3a2.1 2.1 0 0 1 2.6 0" />
        <circle cx="12" cy="18.5" r="0.8" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    title: 'Fibra Óptica y Conectividad LAN',
    description:
      'Implementación y soporte de enlaces y soluciones de fibra óptica, junto con redes LAN, cableado estructurado y Wi-Fi empresarial para una conectividad estable y escalable.',
    checks: ['Enlaces de fibra óptica', 'Integración con redes existentes'],
    icon: (
      <>
        <path d="M5 5h14v14H5zM9 9h6v6H9z" />
        <path d="M2 12h3m14 0h3M12 2v3m0 14v3" />
      </>
    ),
  },
  {
    title: 'Routing, Switches y Segmentación',
    description:
      'Configuración profesional de routers, switches administrables, VLANs y canales dedicados para cámaras IP, servidores e impresoras en red.',
    checks: ['Seguridad y tráfico optimizado', 'Menor latencia y cero conflictos'],
    icon: (
      <>
        <rect x="3.5" y="5" width="17" height="6" rx="1.5" />
        <rect x="3.5" y="13" width="17" height="6" rx="1.5" />
        <path d="M7 8h.01M10 8h.01M7 16h.01M10 16h.01M14 8h3m-3 8h3" />
      </>
    ),
  },
];

const benefits = [
  { title: 'Mayor estabilidad de red', description: 'Internet fluido y sin microcortes' },
  { title: 'Cobertura Wi-Fi optimizada', description: 'Señal fuerte en cada ambiente' },
  { title: 'Cableado ordenado y rotulado', description: 'Fácil mantenimiento y control' },
  { title: 'Infraestructura escalable', description: 'Lista para cámaras, servidores y equipos' },
];

const sectors = [
  'Oficinas',
  'Florícolas',
  'Locales Comerciales',
  'Bodegas',
  'Empresas',
  'Restaurantes y Hoteles',
  'Sistemas CCTV IP',
  'Servidores e Impresoras',
];

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m5 12 4.5 4.5L19 7" />
    </svg>
  );
}

function SectorIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 20h16M6 20V9l6-5 6 5v11M9 20v-6h6v6" />
    </svg>
  );
}

export function Networks() {
  usePageSEO(
    'Redes Informáticas, Fibra Óptica y Cableado Estructurado en Cayambe | InnovaRed',
    'Implementación de redes LAN, fibra óptica, cableado estructurado y Wi-Fi empresarial en Cayambe para hogares, comercios, empresas, instituciones y florícolas.',
  );

  return (
    <>
      <section className={styles.hero} aria-labelledby="networks-title">
        <div className={styles.heroContainer}>
          <div className={styles.heroContent}>
            <p className={styles.heroBadge}>REDES Y CONECTIVIDAD • CAYAMBE</p>
            <h1 className={styles.heroTitle} id="networks-title">
              <span>Redes, Comunicaciones</span>
              <span className={styles.titleHighlight}>y Cableado Estructurado</span>
            </h1>
            <p className={styles.heroDescription}>
              Implementamos redes LAN y soluciones de conectividad para hogares, comercios,
              empresas, instituciones y florícolas. Realizamos cableado estructurado, enlaces y
              soluciones de fibra óptica, Wi-Fi empresarial, organización de racks, configuración
              de routers, switches y conectividad para cámaras IP y servidores.
            </p>
            <p className={styles.coverageNote}>
              Cobertura técnica en Cayambe y sectores aledaños con asesoría, instalación ordenada,
              mantenimiento y soporte local.
            </p>
            <div className={styles.heroActions}>
              <a
                className={styles.primaryCta}
                href="https://wa.me/0988770026"
                target="_blank"
                rel="noopener noreferrer"
              >
                Solicitar cotización
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4A8 8 0 1 1 20 11.5Z" />
                  <path d="m8.2 7.5 1.8-.3 1.2 2.5-1.1.9c.6 1.2 1.5 2.1 2.8 2.7l.9-1.1 2.5 1.2-.3 1.8c-.1.5-.6.9-1.1.8-4.1-.7-7.3-3.9-8-8-.1-.5.3-1 .8-1.1Z" />
                </svg>
              </a>
              <a
                className={styles.secondaryCta}
                href="/catalogo?category=redes&from=networks"
              >
                Ver catálogo de equipos
              </a>
            </div>
          </div>

          <aside className={styles.technicalCard} aria-label="Conectividad profesional">
            <span className={styles.technicalIcon} aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M3.5 9h17M3.5 15h17M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
              </svg>
            </span>
            <p className={styles.technicalLabel}>CONECTIVIDAD PROFESIONAL</p>
            <h2>Infraestructura estable y escalable</h2>
            <p className={styles.technicalDescription}>
              Diseñamos redes empresariales y residenciales con cobertura confiable, equipos
              configurados y capacidad para crecer junto a tus necesidades.
            </p>
            <div className={styles.coveragePills} aria-label="Zona de cobertura">
              <span className={styles.coveragePill}>
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                Cayambe
              </span>
            </div>
          </aside>
        </div>
      </section>

      <section className={styles.solutions} aria-labelledby="solutions-title">
        <div className={styles.solutionsContainer}>
          <header className={styles.sectionHeader}>
            <p className={styles.sectionEyebrow}>INFRAESTRUCTURA Y CONECTIVIDAD</p>
            <h2 className={styles.darkSectionTitle} id="solutions-title">
              Soluciones de red que implementamos
            </h2>
          </header>
          <div className={styles.solutionsGrid}>
            {networkSolutions.map(({ title, description, checks, icon }) => (
              <article className={styles.solutionCard} key={title}>
                <span className={styles.solutionIcon} aria-hidden="true">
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
                <p className={styles.solutionDescription}>{description}</p>
                <ul className={styles.checkList}>
                  {checks.map((check) => (
                    <li key={check}>
                      <CheckIcon />
                      <span>{check}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.diagnosis} aria-label="Diagnóstico, beneficios y sectores">
        <div className={styles.diagnosisContainer}>
          <div className={styles.diagnosisCards}>
            <article className={styles.diagnosisCard}>
              <p className={styles.lightEyebrow}>PROBLEMA COMÚN</p>
              <h2>¿Qué necesidad resolvemos?</h2>
              <p>
                Una red mal instalada genera lentitud, cortes constantes de internet, mala cobertura
                Wi-Fi, cables expuestos, fallas en cámaras IP e impresoras y baja productividad.
              </p>
            </article>
            <article className={styles.diagnosisCard}>
              <p className={styles.lightEyebrow}>SOLUCIÓN INNOVARED</p>
              <h2>¿Cómo te ayudamos?</h2>
              <p>
                Diseñamos e instalamos redes cableadas e inalámbricas con criterios técnicos,
                ordenamiento físico, equipos originales, etiquetado y pruebas de conectividad.
              </p>
            </article>
          </div>

          <div className={styles.benefitsAndSectors}>
            <div className={styles.benefitsBlock}>
              <h2 className={styles.lightBlockTitle}>Beneficios del servicio</h2>
              <div className={styles.benefitsGrid}>
                {benefits.map(({ title, description }) => (
                  <article className={styles.benefitCard} key={title}>
                    <CheckIcon />
                    <div>
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className={styles.sectorsBlock}>
              <h2 className={styles.lightBlockTitle}>Aplicaciones recomendadas</h2>
              <div className={styles.sectorPills}>
                {sectors.map((sector) => (
                  <span className={styles.sectorPill} key={sector}>
                    <SectorIcon />
                    {sector}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
