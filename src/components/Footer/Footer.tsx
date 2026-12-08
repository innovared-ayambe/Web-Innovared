import styles from './Footer.module.css';

const navigationLinks = [
  { label: 'Inicio', href: '/#inicio' },
  { label: 'Nosotros', href: '/nosotros' },
  { label: 'Servicios', href: '/#servicios' },
  { label: 'Contacto', href: '/#contacto' },
];

const serviceLinks = [
  { label: 'Instalaciones', href: '/instalaciones' },
  { label: 'Redes', href: '/redes' },
  { label: 'Servicio Técnico', href: '/servicio-tecnico' },
  { label: 'Diseño Web', href: '/#diseno-web' },
];

const socialLinks = [
  {
    label: 'Instagram',
    href: '#instagram',
    comingSoon: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@InnovaRedCayambe',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M14 4v10.2a4 4 0 1 1-3.2-3.9" />
        <path d="M14 4c.5 2.5 2.2 4.1 4.5 4.5" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/innovared.cayambe',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.3 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.8-.1-1.6-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.2H7.1V13h2.8v8h3.4Z" />
      </svg>
    ),
  },
];

export function Footer() {
  return (
    <footer className={styles.footer} id="footer">
      <div className={styles.container}>
        <section className={styles.brandColumn} aria-label="Acerca de Innova Red">
          <a className={styles.logoLink} href="/#inicio" aria-label="Innova Red, ir al inicio">
            <img className={styles.logo} src="/logo-innovared.svg" alt="Innova Red" />
          </a>
          <p className={styles.description}>
            Soluciones tecnológicas para conectar, proteger e impulsar tu negocio.
          </p>
        </section>

        <nav className={styles.column} aria-label="Navegación del pie de página">
          <h2 className={styles.heading}>Navegación</h2>
          <ul className={styles.linkList}>
            {navigationLinks.map(({ label, href }) => (
              <li key={href}>
                <a className={styles.link} href={href}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav className={styles.column} aria-label="Servicios">
          <h2 className={styles.heading}>Servicios</h2>
          <ul className={styles.linkList}>
            {serviceLinks.map(({ label, href }) => (
              <li key={href}>
                <a className={styles.link} href={href}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <section className={styles.column} aria-labelledby="footer-contact-title">
          <h2 className={styles.heading} id="footer-contact-title">
            Contacto
          </h2>
          <p className={styles.contactText}>¿Necesitas asesoría para tu próximo proyecto?</p>
          <a className={styles.contactLink} href="/#contacto">
            Conversemos
          </a>
          <div className={styles.socialLinks} role="group" aria-label="Redes sociales">
            {socialLinks.map(({ label, href, icon, comingSoon }) => (
              <a
                className={styles.socialLink}
                key={label}
                href={href}
                onClick={comingSoon ? (event) => event.preventDefault() : undefined}
                target={comingSoon ? undefined : '_blank'}
                rel={comingSoon ? undefined : 'noopener noreferrer'}
                aria-label={comingSoon ? `${label} (próximamente)` : label}
              >
                {icon}
              </a>
            ))}
          </div>
        </section>
      </div>
      <p className={styles.copyright}>© Innova Red. Todos los derechos reservados.</p>
    </footer>
  );
}
