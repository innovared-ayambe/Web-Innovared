import { usePageSEO } from '../../hooks/usePageSEO';
import styles from './Contact.module.css';

const whatsappUrl =
  'https://wa.me/593988770026?text=Hola%2C%20quiero%20informaci%C3%B3n%20sobre%20los%20servicios%20de%20InnovaRed%20en%20Cayambe.';
const locationUrl =
  'https://www.google.com/maps/search/?api=1&query=0.0367055%2C-78.1501370';
const locationRequestUrl =
  'https://wa.me/593988770026?text=Hola%2C%20%C2%BFme%20pueden%20compartir%20la%20ubicaci%C3%B3n%20de%20InnovaRed%20en%20Cayambe%3F';

const channels = [
  {
    title: 'WhatsApp',
    detail: '098 877 0026',
    description: 'Asesoría directa para tu proyecto o instalación.',
    action: 'Escribir por WhatsApp',
    href: whatsappUrl,
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M20.1 11.8a8.1 8.1 0 0 1-12 7.1L4 20l1.1-4a8.1 8.1 0 1 1 15-4.2Z" />
        <path d="M8.2 7.8c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4 0 .6l-.5.7c-.2.2-.2.4 0 .6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.3.3.5 0 .4-.2 1.2-.7 1.6-.5.5-1.2.7-2 .6-1.1-.2-2.5-.9-3.8-2.1-1.1-1-2.1-2.5-2.4-3.5-.3-1 .1-1.9.4-2.5Z" />
      </svg>
    ),
  },
  {
    title: 'Llamada directa',
    detail: '098 877 0026',
    description: 'Conversemos directamente sobre lo que necesitas.',
    action: 'Iniciar llamada',
    href: 'tel:+593988770026',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a14 14 0 0 1-8-8l2-2-2-5Z" />
      </svg>
    ),
  },
  {
    title: 'Correo electrónico',
    detail: 'innovaredcayambe@gmail.com',
    description: 'Cuéntanos sobre tu proyecto y te responderemos.',
    action: 'Escribir al correo',
    href: 'mailto:innovaredcayambe@gmail.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    ),
  },
  {
    title: 'Horarios y modalidad',
    detail: 'Lunes a sábado',
    description:
      'Lun–vie: 08:30–18:00; sábados: 09:00–13:00. Atención en tienda y visitas técnicas en Cayambe y alrededores.',
    action: 'Coordinar una visita',
    href: locationRequestUrl,
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
];

const coverageAreas = [
  'Cayambe',
  'Tabacundo',
  'Ayora',
  'Juan Montalvo',
  'Cangahua',
  'Olmedo',
  'El Quinche',
];

export function Contact() {
  usePageSEO(
    'Contacto | InnovaRed Cayambe',
    'Contacta a InnovaRed en Cayambe, Pichincha. Asesoría, instalaciones y visitas técnicas de tecnología, seguridad electrónica y redes.',
  );

  return (
    <>
      <section className={styles.hero} aria-labelledby="contact-title">
        <div className={styles.heroContainer}>
          <div className={styles.heroContent}>
            <p className={styles.badge}>
              <span className={styles.badgeDot} />
              INNOVARED · CAYAMBE, PICHINCHA
            </p>
            <h1 className={styles.heroTitle} id="contact-title">
              Tecnología que conecta.
              <span className={styles.titleHighlight}>Atención que responde.</span>
            </h1>
            <p className={styles.heroDescription}>
              Recibe asesoría e instalaciones de tecnología, seguridad electrónica y redes en
              Cayambe y sus alrededores. Cuéntanos qué necesitas y te ayudamos a encontrar la
              solución adecuada.
            </p>
            <div className={styles.heroActions}>
              <a
                className={styles.primaryButton}
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Escribir por WhatsApp
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M4 10h12m-5-5 5 5-5 5" />
                </svg>
              </a>
              <a
                className={styles.secondaryButton}
                href={locationUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Cómo llegar (Google Maps)
              </a>
            </div>
          </div>

          <div className={styles.heroPanel} aria-label="Canales y servicios de InnovaRed">
            <div className={styles.panelTopline}>
              <span className={styles.panelLabel}>CENTRO DE ATENCIÓN</span>
              <span className={styles.activeStatus}>
                <span className={styles.statusDot} />
                Canales activos
              </span>
            </div>
            <div className={styles.responseCard}>
              <span className={styles.responseIcon} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
              </span>
              <div>
                <span className={styles.cardLabel}>TIEMPO DE RESPUESTA</span>
                <strong className={styles.responseTitle}>Hablemos de tu proyecto</strong>
                <span className={styles.responseCopy}>En horario de atención, con nuestro equipo</span>
              </div>
            </div>
            <div className={styles.quickServices}>
              <p className={styles.servicesLabel}>SOLUCIONES RÁPIDAS</p>
              <div className={styles.servicePills}>
                <span>Seguridad electrónica</span>
                <span>Redes y conectividad</span>
                <span>Instalaciones</span>
                <span>Soporte técnico</span>
              </div>
            </div>
            <div className={styles.panelFooter}>
              <span className={styles.panelMarker} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </span>
              <span>Atención local en Cayambe</span>
              <span className={styles.panelFooterServices}>
                Asesoría cercana · Instalación + Soporte
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.channelsSection} aria-labelledby="channels-title">
        <div className={styles.sectionContainer}>
          <div className={styles.sectionIntro}>
            <p className={styles.eyebrow}>CANALES DIRECTOS</p>
            <h2 className={styles.sectionTitle} id="channels-title">
              Elige cómo quieres contactarnos
            </h2>
            <p className={styles.sectionDescription}>
              Estamos cerca para asesorarte, coordinar una visita técnica o resolver tus dudas.
            </p>
          </div>

          <div className={styles.channelsGrid}>
            {channels.map(({ title, detail, description, action, href, external, icon }) => (
              <a
                className={styles.channelCard}
                href={href}
                key={title}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
              >
                <span className={styles.channelIcon}>{icon}</span>
                <span className={styles.channelTitle}>{title}</span>
                <span className={styles.channelDetail}>{detail}</span>
                <span className={styles.channelDescription}>{description}</span>
                <span className={styles.channelAction}>
                  {action}
                  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path d="M4 10h12m-5-5 5 5-5 5" />
                  </svg>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.locationSection} aria-labelledby="location-title">
        <div className={styles.locationContainer}>
          <div className={styles.locationDetails}>
            <p className={styles.eyebrow}>UBICACIÓN Y COBERTURA</p>
            <h2 className={styles.sectionTitle} id="location-title">
              Estamos en Cayambe
            </h2>
            <p className={styles.sectionDescription}>
              Visítanos en Cayambe o coordinemos una visita técnica en tu zona.
            </p>
            <div className={styles.addressCard}>
              <span className={styles.addressIcon} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </span>
              <div>
                <h3>InnovaRed · Cayambe</h3>
                <p>
                  Av. Natalia Jarrín, a media cuadra al sur de la calle Venezuela y Parque Rubén
                  Rodríguez, Cayambe.
                </p>
              </div>
            </div>
            <h3 className={styles.coverageTitle}>Cobertura cercana</h3>
            <ul className={styles.coverageList}>
              {coverageAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
            <div className={styles.locationActions}>
              <a
                className={styles.primaryButton}
                href={locationUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Abrir en Google Maps
              </a>
            </div>
          </div>

          <div className={styles.mapFrame}>
            <iframe
              src="https://www.google.com/maps?q=0.0367055%2C-78.1501370&output=embed"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Mapa de InnovaRed en Cayambe, Pichincha"
            />
          </div>
        </div>
      </section>
    </>
  );
}
