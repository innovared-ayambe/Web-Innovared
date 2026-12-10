import { useState, type ReactNode } from 'react';
import styles from './Navbar.module.css';

const navigationLinks = [
  { type: 'link', label: 'INICIO', href: '/#inicio' },
  { type: 'link', label: 'NOSOTROS', href: '/nosotros' },
  { type: 'services', label: 'SERVICIOS' },
  { type: 'link', label: 'CATÁLOGO', href: '/catalogo' },
  { type: 'link', label: 'CONTACTO', href: '/contacto' },
] as const;

const serviceLinks = [
  { label: 'Instalaciones', href: '/instalaciones' },
  { label: 'Redes', href: '/redes' },
  { label: 'Servicio Técnico', href: '/servicio-tecnico' },
  { label: 'Diseño Web', href: '/diseno-web' },
];

function isNavigationLinkActive(href: string, currentPath: string) {
  return (href === '/nosotros' && currentPath === '/nosotros')
    || (href === '/contacto' && currentPath === '/contacto')
    || (href === '/catalogo' && currentPath === '/catalogo')
    || (href === '/instalaciones' && currentPath === '/instalaciones')
    || (href === '/redes' && currentPath === '/redes')
    || (href === '/servicio-tecnico' && currentPath === '/servicio-tecnico')
    || (href === '/diseno-web' && currentPath === '/diseno-web')
    || (href === '/#inicio' && currentPath === '/');
}

const socialLinks: {
  label: string;
  href: string;
  className: string;
  icon: ReactNode;
  comingSoon?: boolean;
}[] = [
  {
    label: 'Instagram',
    href: '#instagram',
    className: styles.instagram,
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
    className: styles.tiktok,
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
    className: styles.facebook,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.3 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.8-.1-1.6-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.2H7.1V13h2.8v8h3.4Z" />
      </svg>
    ),
  },
];

function SocialLinks({ className }: { className: string }) {
  return (
    <div className={className} role="group" aria-label="Redes sociales">
      {socialLinks.map(({ label, href, className: networkClass, icon, comingSoon }) => (
        <a
          className={`${styles.socialLink} ${networkClass}`}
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
  );
}

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';

  return (
    <header className={styles.navbar}>
      <div className={styles.container}>
        <a className={styles.logo} href="/#inicio" aria-label="InnovaRed, ir al inicio">
          <img src="/logo-innovared.svg" alt="InnovaRed" />
        </a>

        <button
          className={styles.menuButton}
          type="button"
          aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => {
            setIsMenuOpen((isOpen) => !isOpen);
            setIsServicesOpen(false);
          }}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          className={`${styles.navigation} ${isMenuOpen ? styles.navigationOpen : ''}`}
          id="primary-navigation"
          aria-label="Navegación principal"
        >
          <ul className={styles.linkList}>
            {navigationLinks.map((item) =>
              item.type === 'services' ? (
                <li
                  className={styles.servicesItem}
                  key={item.label}
                  onMouseLeave={() => setIsServicesOpen(false)}
                >
                  <button
                    className={`${styles.link} ${styles.servicesTrigger}`}
                    type="button"
                    aria-expanded={isServicesOpen}
                    aria-controls="services-submenu"
                    onClick={() => setIsServicesOpen((isOpen) => !isOpen)}
                  >
                    {item.label}
                    <svg
                      className={`${styles.chevron} ${isServicesOpen ? styles.chevronOpen : ''}`}
                      viewBox="0 0 12 12"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path d="m2.5 4.5 3.5 3 3.5-3" />
                    </svg>
                  </button>
                  <ul
                    className={`${styles.submenu} ${isServicesOpen ? styles.submenuOpen : ''}`}
                    id="services-submenu"
                    aria-label="Opciones de servicios"
                  >
                    {serviceLinks.map(({ label, href }) => (
                      <li key={href}>
                        <a
                          className={`${styles.submenuLink} ${
                            isNavigationLinkActive(href, currentPath) ? styles.activeLink : ''
                          }`}
                          href={href}
                          aria-current={
                            isNavigationLinkActive(href, currentPath) ? 'page' : undefined
                          }
                          onClick={() => {
                            setIsServicesOpen(false);
                            setIsMenuOpen(false);
                          }}
                        >
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.href}>
                  <a
                    className={`${styles.link} ${
                      isNavigationLinkActive(item.href, currentPath) ? styles.activeLink : ''
                    }`}
                    href={item.href}
                    aria-current={
                      isNavigationLinkActive(item.href, currentPath) ? 'page' : undefined
                    }
                    onClick={() => {
                      setIsMenuOpen(false);
                      setIsServicesOpen(false);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ),
            )}
          </ul>
          <SocialLinks className={styles.mobileSocialLinks} />
        </nav>

        <SocialLinks className={styles.desktopSocialLinks} />
      </div>
    </header>
  );
}
