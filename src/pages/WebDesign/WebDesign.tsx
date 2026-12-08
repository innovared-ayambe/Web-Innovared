import styles from './WebDesign.module.css';
import { usePageSEO } from '../../hooks/usePageSEO';

const whatsappNumber = '593988770026';

const webSolutions = [
  {
    title: 'Páginas Web y Landing Pages',
    description:
      'Sitios corporativos e informativos diseñados para transmitir confianza, posicionar tu marca en Google y captar clientes.',
    checks: ['Diseño 100% adaptable a móviles', 'Botón directo a WhatsApp y SEO local'],
    message:
      'Hola InnovaRed, necesito información sobre una página web o landing page para mi negocio. Se trata de: ',
    icon: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18M7 6.5h.01M10 6.5h.01m1 6-2 2 2 2m4-4 2 2-2 2" />
      </>
    ),
  },
  {
    title: 'Catálogos Digitales y Tiendas',
    description:
      'Muestra tus productos o servicios con fotos, categorías, precios y pedidos directos sin depender solo de redes sociales.',
    checks: ['Catálogo autoadministrable', 'Pedidos rápidos por WhatsApp'],
    message:
      'Hola InnovaRed, necesito información sobre un catálogo digital o tienda online. Mi negocio es de: ',
    icon: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18M8 13h3m-3 3h8m-8-6h8" />
      </>
    ),
  },
  {
    title: 'Sistemas Web y Apps a Medida',
    description:
      'Herramientas personalizadas para inventario, agendamiento de citas, gestión de clientes o automatización interna.',
    checks: ['Acceso seguro desde cualquier equipo', 'Adaptado al flujo de tu empresa'],
    message:
      'Hola InnovaRed, necesito información sobre un sistema web o aplicación a medida. Lo que necesito automatizar es: ',
    icon: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M8 9v6m8-6v6m-8-3h8M9 4V2m6 2V2" />
      </>
    ),
  },
];

const benefits = [
  { title: 'Mayor confianza y presencia', description: 'Imagen profesional 24/7' },
  { title: 'Posicionamiento local en Google', description: 'Encuentran tu negocio fácil' },
  { title: 'Contacto directo por WhatsApp', description: 'Más consultas y ventas' },
  { title: 'Procesos automatizados', description: 'Ahorro de tiempo en gestión' },
];

const applications = [
  'Páginas Web Empresariales',
  'Landing Pages',
  'Catálogos Electrónicos',
  'Sistemas de Inventario',
  'Agendamiento de Citas',
  'Apps Web y Móviles',
  'Negocios Locales',
  'Florícolas y Empresas',
];

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4A8 8 0 1 1 20 11.5Z" />
      <path d="m8.2 7.5 1.8-.3 1.2 2.5-1.1.9c.6 1.2 1.5 2.1 2.8 2.7l.9-1.1 2.5 1.2-.3 1.8c-.1.5-.6.9-1.1.8-4.1-.7-7.3-3.9-8-8-.1-.5.3-1 .8-1.1Z" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m5 12 4.5 4.5L19 7" />
    </svg>
  );
}

function ApplicationIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 20h16M6 20V9l6-5 6 5v11M9 20v-6h6v6" />
    </svg>
  );
}

export function WebDesign() {
  usePageSEO(
    'Diseño Web, Catálogos Digitales y Software en Cayambe | InnovaRed',
    'Diseño web, catálogos digitales, tiendas y software a medida en Cayambe para hogares, comercios, empresas, instituciones y florícolas.',
  );

  const heroMessage =
    'Hola InnovaRed, necesito información sobre diseño web o desarrollo digital. Mi proyecto es: ';

  return (
    <>
      <section className={styles.hero} aria-labelledby="web-design-title">
        <div className={styles.heroContainer}>
          <div className={styles.heroContent}>
            <p className={styles.heroBadge}>DESARROLLO DIGITAL • CAYAMBE</p>
            <h1 className={styles.heroTitle} id="web-design-title">
              <span>Diseño Web, Catálogos</span>
              <span className={styles.titleHighlight}>y Aplicaciones a Medida</span>
            </h1>
            <p className={styles.heroDescription}>
              Desarrollamos sitios web modernos, rápidos y responsivos para empresas, negocios y
              emprendimientos. Creamos páginas corporativas, catálogos digitales, integración con
              WhatsApp, SEO local y sistemas web para automatizar tus procesos.
            </p>
            <p className={styles.coverageNote}>
              Desarrollo digital desde Cayambe con diseño adaptable a celulares, dominio, hosting y
              acompañamiento técnico continuo.
            </p>
            <div className={styles.heroActions}>
              <a
                className={styles.primaryCta}
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(heroMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Solicitar cotización
                <WhatsAppIcon />
              </a>
              <a className={styles.secondaryCta} href="/catalogo">
                Ver catálogo de equipos
              </a>
            </div>
          </div>

          <aside className={styles.technicalCard} aria-label="Desarrollo digital en Cayambe">
            <span className={styles.technicalIcon} aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="4" width="18" height="16" rx="2" />
                <path d="M3 9h18M7 6.5h.01M10 6.5h.01m1 6-2 2 2 2m4-4 2 2-2 2" />
              </svg>
            </span>
            <p className={styles.technicalLabel}>DESARROLLO DIGITAL</p>
            <h2>
              Presencia moderna.
              <br />
              Resultados reales.
            </h2>
            <p className={styles.technicalDescription}>
              Experiencias digitales ágiles y claras para presentar tu negocio y conectar con más
              clientes.
            </p>
            <div className={styles.coveragePills} aria-label="Ubicación">
              <span className={styles.coveragePill}>
                <PinIcon />
                Cayambe
              </span>
            </div>
          </aside>
        </div>
      </section>

      <section className={styles.solutions} aria-labelledby="solutions-title">
        <div className={styles.solutionsContainer}>
          <header className={styles.sectionHeader}>
            <p className={styles.sectionEyebrow}>SOLUCIONES WEB Y SOFTWARE</p>
            <h2 className={styles.darkSectionTitle} id="solutions-title">
              Desarrollamos lo que tu negocio necesita
            </h2>
          </header>
          <div className={styles.solutionsGrid}>
            {webSolutions.map(({ title, description, checks, message, icon }) => (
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
                <a
                  className={styles.serviceLink}
                  href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Consultar este servicio →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.diagnosis} aria-label="Diagnóstico, beneficios y soluciones recomendadas">
        <div className={styles.diagnosisContainer}>
          <div className={styles.diagnosisCards}>
            <article className={styles.diagnosisCard}>
              <p className={styles.lightEyebrow}>PROBLEMA COMÚN</p>
              <h2>¿Qué necesidad resolvemos?</h2>
              <p>
                Muchos negocios dependen únicamente de redes sociales y no cuentan con una web
                profesional o sistema propio que genere confianza, muestre su catálogo y facilite
                captar clientes.
              </p>
            </article>
            <article className={styles.diagnosisCard}>
              <p className={styles.lightEyebrow}>SOLUCIÓN INNOVARED</p>
              <h2>¿Cómo te ayudamos?</h2>
              <p>
                Diseñamos y desarrollamos páginas web, catálogos digitales y sistemas a medida
                rápidos, intuitivos y listos para conectarse con tus clientes desde cualquier
                dispositivo.
              </p>
            </article>
          </div>

          <div className={styles.benefitsAndApplications}>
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

            <div className={styles.applicationsBlock}>
              <h2 className={styles.lightBlockTitle}>Aplicaciones recomendadas</h2>
              <div className={styles.applicationPills}>
                {applications.map((application) => (
                  <span className={styles.applicationPill} key={application}>
                    <ApplicationIcon />
                    {application}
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
