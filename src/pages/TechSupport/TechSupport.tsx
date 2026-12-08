import styles from './TechSupport.module.css';
import { usePageSEO } from '../../hooks/usePageSEO';

const whatsappNumber = '593988770026';

const technicalServices = [
  {
    title: 'Reparación de computadoras y laptops',
    description:
      'Revisión de equipos que no encienden, se reinician o presentan fallas de hardware y temperatura.',
    checks: ['Diagnóstico de placa, disco y RAM', 'Cambio de componentes compatibles'],
    message:
      'Hola InnovaRed, necesito información sobre reparación de computadoras o laptops. Mi equipo es: ',
    icon: (
      <>
        <rect x="3" y="4" width="18" height="13" rx="2" />
        <path d="M2 21h20M8 17l-1 4m9-4 1 4m-5-13v5m-2.5-2.5h5" />
      </>
    ),
  },
  {
    title: 'Mantenimiento preventivo y optimización',
    description:
      'Limpieza interna profunda, cambio de pasta térmica y aceleración del sistema antes de fallos críticos.',
    checks: ['Limpieza física y ventilación', 'Optimización y mejora a SSD / RAM'],
    message:
      'Hola InnovaRed, necesito información sobre mantenimiento preventivo y optimización. Mi equipo es: ',
    icon: (
      <>
        <path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18l3 3 5.3-5.3a5 5 0 0 0 6.4-6.4L15 12l-3-3z" />
        <path d="m3 18 3 3" />
      </>
    ),
  },
  {
    title: 'Instalación de Windows y formateo',
    description:
      'Instalación limpia y ordenada del sistema operativo cuidando previamente tus archivos importantes.',
    checks: ['Respaldo previo de información', 'Drivers y configuración completa'],
    message:
      'Hola InnovaRed, necesito información sobre instalación de Windows y formateo. Mi equipo es: ',
    icon: (
      <>
        <path d="m3 5 8-1v7H3zM13 3.8 21 3v8h-8zM3 13h8v7l-8-1zM13 13h8v8l-8-1z" />
      </>
    ),
  },
  {
    title: 'Instalación de programas y Microsoft Office',
    description:
      'Dejamos tu computadora lista para estudiar, trabajar o administrar tu negocio sin conflictos.',
    checks: ['Paquete Office y utilitarios', 'Programas de diseño o gestión'],
    message:
      'Hola InnovaRed, necesito información sobre instalación de programas y Microsoft Office. Mi equipo es: ',
    icon: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 7h8m-8 4h8m-8 4h5" />
      </>
    ),
  },
  {
    title: 'Activación de licencias de Windows y Office',
    description:
      'Activación segura y revisión del estado de tus licencias originales de Windows y Microsoft Office.',
    checks: ['Licencias válidas y estables', 'Solución a errores de activación'],
    message:
      'Hola InnovaRed, necesito información sobre activación de licencias de Windows y Office. Mi equipo es: ',
    icon: (
      <>
        <path d="M12 3 20 6v5c0 5-3.4 8.2-8 10-4.6-1.8-8-5-8-10V6z" />
        <path d="m8.5 12 2.2 2.2 4.8-4.8" />
      </>
    ),
  },
  {
    title: 'Impresión y Soluciones de Identificación',
    description:
      'Venta y mantenimiento de impresoras, revisión de sistemas de tinta y consumibles, impresoras térmicas y etiquetadoras para negocios y florícolas.',
    checks: ['Mantenimiento y diagnóstico de impresoras', 'Soluciones para etiquetas y consumibles'],
    message:
      'Hola InnovaRed, necesito información sobre impresión y soluciones de identificación: impresoras, tintas, consumibles, impresoras térmicas o etiquetadoras. Mi negocio/modelo es: ',
    icon: (
      <>
        <path d="M6 8V3h12v5M6 17H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
        <path d="M6 14h12v7H6zM17 11h.01" />
      </>
    ),
  },
];

const guarantees = [
  'Diagnóstico claro antes de reparar',
  'Respaldo seguro de archivos',
  'Licencias y repuestos originales',
  'Soporte técnico en Cayambe',
];

const equipmentTypes = [
  'Laptops y PCs de escritorio',
  'Impresoras de hogar y oficina',
  'Equipos de estudiantes',
  'Negocios y comercios',
  'Oficinas y florícolas',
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

function GuaranteeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m12 3 8 3v5c0 5-3.4 8.2-8 10-4.6-1.8-8-5-8-10V6z" />
      <path d="m8.5 12 2.2 2.2 4.8-4.8" />
    </svg>
  );
}

function EquipmentIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 5h16v12H4zM2 21h20M9 17l-1 4m7-4 1 4" />
    </svg>
  );
}

export function TechSupport() {
  usePageSEO(
    'Mantenimiento y Reparación de Computadoras e Impresoras en Cayambe | InnovaRed',
    'Servicio técnico en Cayambe para mantenimiento y reparación de computadoras, laptops e impresoras. Venta y soporte de impresoras térmicas y etiquetadoras para negocios y florícolas.',
  );

  const diagnosisMessage =
    'Hola InnovaRed, necesito ayuda con servicio técnico para mi equipo. El problema es: ';

  return (
    <>
      <section className={styles.hero} aria-labelledby="tech-support-title">
        <div className={styles.heroContainer}>
          <div className={styles.heroContent}>
            <p className={styles.heroBadge}>SOPORTE INFORMÁTICO • SERVICIO TÉCNICO LOCAL</p>
            <h1 className={styles.heroTitle} id="tech-support-title">
              <span>Reparación y Soporte de</span>
              <span className={styles.titleHighlight}>Computadoras e Impresoras</span>
            </h1>
            <p className={styles.heroDescription}>
              ¿Tu equipo está lento, no enciende o tu impresora falla? En InnovaRed realizamos
              diagnóstico preciso, mantenimiento preventivo, formateo con respaldo seguro y
              activación de licencias originales en Cayambe. También ofrecemos venta y
              mantenimiento de impresoras, revisión de sistemas de tinta y consumibles, impresoras
              térmicas y etiquetadoras para negocios y florícolas.
            </p>
            <p className={styles.coverageNote}>
              Atención en taller y visitas técnicas a domicilio o empresas en Cayambe con garantía
              y repuestos originales.
            </p>
            <div className={styles.heroActions}>
              <a
                className={styles.primaryCta}
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(diagnosisMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Solicitar diagnóstico
                <WhatsAppIcon />
              </a>
              <a
                className={styles.secondaryCta}
                href="/catalogo?category=componentes&from=tech-support"
              >
                Ver catálogo de equipos
              </a>
            </div>
          </div>

          <aside className={styles.technicalCard} aria-label="Soporte especializado en Cayambe">
            <span className={styles.technicalIcon} aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="4" width="18" height="13" rx="2" />
                <path d="M2 21h20M8 17l-1 4m9-4 1 4m-5-13v5m-2.5-2.5h5" />
              </svg>
            </span>
            <p className={styles.technicalLabel}>SOPORTE ESPECIALIZADO</p>
            <h2>
              Diagnóstico preciso.
              <br />
              Soporte cercano y confiable.
            </h2>
            <p className={styles.technicalDescription}>
              Revisamos, explicamos y probamos cada equipo para que sepas qué necesita antes de
              autorizar cualquier reparación.
            </p>
            <div className={styles.coveragePills} aria-label="Zona de atención">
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
            <p className={styles.sectionEyebrow}>
              SERVICIO TÉCNICO DE COMPUTADORAS E IMPRESORAS
            </p>
            <h2 className={styles.darkSectionTitle} id="solutions-title">
              Encuentra ayuda para lo que necesita tu equipo
            </h2>
          </header>
          <div className={styles.solutionsGrid}>
            {technicalServices.map(({ title, description, checks, message, icon }) => (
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
                  <WhatsAppIcon />
                  Consultar este servicio
                  <span aria-hidden="true">→</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.diagnosis} aria-label="Diagnóstico, garantías y equipos atendidos">
        <div className={styles.diagnosisContainer}>
          <div className={styles.diagnosisCards}>
            <article className={styles.diagnosisCard}>
              <p className={styles.lightEyebrow}>PROBLEMA COMÚN</p>
              <h2>¿Qué necesidad resolvemos?</h2>
              <p>
                Una laptop que se recalienta, una PC lenta o una impresora detenida frenan tus
                estudios o tu negocio. Detectamos la causa real para darte una solución honesta y
                duradera.
              </p>
            </article>
            <article className={styles.diagnosisCard}>
              <p className={styles.lightEyebrow}>SOLUCIÓN INNOVARED</p>
              <h2>¿Cómo te ayudamos?</h2>
              <p>
                Evaluamos tu equipo, te explicamos el trabajo y presupuesto antes de intervenir,
                respaldamos tus archivos clave y entregamos el equipo probado.
              </p>
            </article>
          </div>

          <div className={styles.guarantees} aria-label="Garantías de servicio">
            {guarantees.map((guarantee) => (
              <div className={styles.guaranteeCard} key={guarantee}>
                <GuaranteeIcon />
                <span>{guarantee}</span>
              </div>
            ))}
          </div>

          <div className={styles.equipmentTypes} aria-label="Equipos y sectores atendidos">
            {equipmentTypes.map((equipment) => (
              <span className={styles.equipmentPill} key={equipment}>
                <EquipmentIcon />
                {equipment}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
