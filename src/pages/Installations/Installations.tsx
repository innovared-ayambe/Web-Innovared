import styles from './Installations.module.css';
import { usePageSEO } from '../../hooks/usePageSEO';

const installations = [
  {
    title: 'Seguridad y Videovigilancia',
    description: (
      <>
        Instalación profesional de cámaras IP y analógicas <strong>Hikvision, HiLook y EZVIZ</strong>.
        Alarmas inteligentes <strong>Tuya Smart</strong> y control de acceso biométrico.
      </>
    ),
    checks: ['Monitoreo desde tu celular 24/7', 'Visión nocturna a color'],
    icon: (
      <>
        <path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h7A2.5 2.5 0 0 1 16 8.5v7a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 4 15.5z" />
        <path d="m16 10 4-2v8l-4-2" />
        <circle cx="10" cy="12" r="2" />
      </>
    ),
  },
  {
    title: 'Cableado Estructurado y Redes',
    description:
      'Tendido ordenado de cableado UTP Cat6/Cat6A, racks de comunicaciones, puntos de red y enlaces inalámbricos para oficinas, bodegas y áreas de postcosecha.',
    checks: ['Certificación y rotulado limpio', 'Conexión estable sin interferencias'],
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
    title: 'Control de Acceso y Perímetro',
    description:
      'Biométricos de huella y rostro, cerraduras electromagnéticas, videoporteros inteligentes y sensores perimetrales integrados a tu móvil.',
    checks: ['Historial de ingresos en tiempo real', 'Alertas instantáneas al celular'],
    icon: (
      <>
        <path d="M12 3 19 6v5c0 4.5-3 7.7-7 10-4-2.3-7-5.5-7-10V6l7-3Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
];

const benefits = [
  { title: 'Monitoreo remoto 24/7', description: 'Desde Android, iOS y PC' },
  { title: 'Cableado oculto y estético', description: 'Tubería y canalización técnica' },
  { title: 'Equipos 100% originales', description: 'Garantía directa y respaldo' },
  { title: 'Capacitación y soporte', description: 'Acompañamiento post-instalación' },
];

const sectors = [
  'Viviendas',
  'Florícolas y Postcosecha',
  'Locales Comerciales',
  'Bodegas y Galpones',
  'Oficinas',
  'Condominios',
  'Instituciones Educativas',
  'Parqueaderos',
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

export function Installations() {
  usePageSEO(
    'Cámaras de Seguridad e Instalación en Cayambe | InnovaRed',
    'Instalación de cámaras de seguridad, videovigilancia, alarmas y control de acceso en Cayambe para hogares, comercios, empresas, instituciones y florícolas.',
  );

  return (
    <>
      <section className={styles.hero} aria-labelledby="installations-title">
        <div className={styles.heroContainer}>
          <div className={styles.heroContent}>
            <p className={styles.heroBadge}>INSTALACIONES CERTIFICADAS • CAYAMBE</p>
            <h1 className={styles.heroTitle} id="installations-title">
              <span>Instalaciones Tecnológicas y</span>
              <span className={styles.titleHighlight}>Seguridad Integral</span>
            </h1>
            <p className={styles.heroDescription}>
              Implementamos sistemas completos de videovigilancia, alarmas inteligentes, control de
              acceso y cableado estructurado para hogares, locales comerciales y florícolas. Equipos
              originales, instalación ordenada y configuración lista para usar.
            </p>
            <p className={styles.coverageNote}>
              Cobertura técnica en Cayambe y sectores aledaños con garantía escrita y soporte local.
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
                href="/catalogo?category=camaras&from=installations"
              >
                Ver catálogo de equipos
              </a>
            </div>
          </div>

          <aside className={styles.technicalCard} aria-label="Respaldo técnico y cobertura">
            <span className={styles.technicalIcon} aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 3 19 6v5c0 4.5-3 7.7-7 10-4-2.3-7-5.5-7-10V6l7-3Z" />
                <path d="M8.5 11.5A2.5 2.5 0 0 1 11 9h2a2.5 2.5 0 0 1 2.5 2.5v2A2.5 2.5 0 0 1 13 16h-2a2.5 2.5 0 0 1-2.5-2.5z" />
                <circle cx="12" cy="12.5" r="1" />
              </svg>
            </span>
            <p className={styles.technicalLabel}>IMPLEMENTACIÓN LLAVE EN MANO</p>
            <h2>Infraestructura segura y ordenada</h2>
            <p className={styles.technicalDescription}>
              Diseñamos, instalamos y configuramos cada sistema para que funcione desde el primer
              día, con respaldo técnico local y garantía escrita.
            </p>
            <div className={styles.coveragePills} aria-label="Zonas de cobertura">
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
            <p className={styles.sectionEyebrow}>SOLUCIONES A MEDIDA</p>
            <h2 className={styles.darkSectionTitle} id="solutions-title">
              Sistemas que instalamos y configuramos
            </h2>
          </header>
          <div className={styles.solutionsGrid}>
            {installations.map(({ title, description, checks, icon }) => (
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
                Puntos ciegos sin cobertura, cableado expuesto o desordenado, grabadores sin respaldo
                y equipos sin configuración móvil que dejan vulnerables tus instalaciones.
              </p>
            </article>
            <article className={styles.diagnosisCard}>
              <p className={styles.lightEyebrow}>SOLUCIÓN INNOVARED</p>
              <h2>¿Cómo lo implementamos?</h2>
              <p>
                Evaluamos técnicamente el sitio, definimos puntos críticos, seleccionamos equipos
                originales y entregamos el sistema probado, rotulado y configurado en tu celular.
              </p>
            </article>
          </div>

          <div className={styles.benefitsAndSectors}>
            <div className={styles.benefitsBlock}>
              <h2 className={styles.lightBlockTitle}>Beneficios clave</h2>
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
