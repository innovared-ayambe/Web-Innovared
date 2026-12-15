import type { ReactNode } from 'react';
import styles from './CorporateSolutions.module.css';

interface OperationalPillar {
  title: string;
  description: string;
  icon: ReactNode;
}

const pillars: OperationalPillar[] = [
  {
    title: 'Mantenimiento Preventivo',
    description: 'Visitas programadas para evitar fallos críticos.',
    icon: (
      <>
        <rect x="3.5" y="5" width="17" height="16" rx="2" />
        <path d="M7.5 3v4m9-4v4M3.5 9.5h17M8 13h3m-3 4h3m3-4h2m-2 4h2" />
      </>
    ),
  },
  {
    title: 'Soporte Prioritario',
    description: 'Atención ágil en sitio o vía remota.',
    icon: <path d="m13 2-9 12h7l-1 8 10-13h-7z" />,
  },
  {
    title: 'Servidores y Backups',
    description: 'Respaldo seguro de facturación y nómina.',
    icon: (
      <>
        <ellipse cx="12" cy="5" rx="8.5" ry="3" />
        <path d="M3.5 5v7c0 1.66 3.8 3 8.5 3s8.5-1.34 8.5-3V5M3.5 12v7c0 1.66 3.8 3 8.5 3 .9 0 1.77-.05 2.58-.15" />
        <path d="M8 9h.01M8 16h.01m9.5 1.5 1.5 1.5 3-3" />
      </>
    ),
  },
  {
    title: 'Seguridad Perimetral',
    description: 'Control de postcosecha, bodegas y accesos.',
    icon: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="M2 12s3.5-5 10-5 10 5 10 5-3.5 5-10 5S2 12 2 12Z" />
        <circle cx="12" cy="12" r="2" />
      </>
    ),
  },
  {
    title: 'Impresión e Identificación',
    description:
      'Venta y mantenimiento de impresoras, revisión de sistemas de tinta y consumibles, impresoras térmicas y etiquetadoras para negocios y florícolas.',
    icon: (
      <>
        <path d="M6 8V3h12v5M6 17H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
        <path d="M6 14h12v7H6zM17 11h.01" />
      </>
    ),
  },
];

export function CorporateSolutions() {
  return (
    <section className={styles.section} aria-labelledby="corporate-title">
      <div className={styles.container}>
        <div className={styles.imageFrame}>
          <img
            className={styles.image}
            src="/images/soluciones-corporativas.webp"
            alt="Técnico de soporte TI revisando rack de servidores y equipos de etiquetado"
            loading="lazy"
          />
        </div>

        <div className={styles.content}>
          <p className={styles.badge}>SECTOR PRODUCTIVO • CAYAMBE Y CANGAHUA</p>
          <h2 className={styles.title} id="corporate-title">
            <span>Soluciones Corporativas para</span>
            <span className={styles.titleHighlight}>Empresas y Florícolas</span>
          </h2>
          <p className={styles.description}>
            Sabemos que en una florícola o empresa, una falla en el servidor, en la red o en las
            impresoras de etiquetas detiene toda la producción. Ofrecemos planes de soporte con
            respuesta rápida.
          </p>

          <ul className={styles.pillars}>
            {pillars.map((pillar) => (
              <li className={styles.pillar} key={pillar.title}>
                <span className={styles.iconBox} aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {pillar.icon}
                  </svg>
                </span>
                <span className={styles.pillarText}>
                  <span className={styles.pillarTitle}>{pillar.title}</span>
                  <span className={styles.pillarDescription}>{pillar.description}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
