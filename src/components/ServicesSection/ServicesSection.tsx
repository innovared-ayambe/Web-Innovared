import { ServiceCard } from '../ServiceCard/ServiceCard';
import styles from './ServicesSection.module.css';

const services = [
  {
    id: 'instalaciones',
    title: 'Instalaciones',
    description:
      'Cableado estructurado, cámaras de seguridad, control de acceso y equipamiento físico.',
  },
  {
    id: 'redes',
    title: 'Redes',
    description:
      'Diseño, configuración y optimización de redes LAN/Wi-Fi empresariales de alta velocidad.',
  },
  {
    id: 'servicio-tecnico',
    title: 'Servicio Técnico',
    description:
      'Mantenimiento preventivo y correctivo de equipos, servidores y soporte especializado.',
  },
  {
    id: 'diseno-web',
    title: 'Diseño Web',
    description:
      'Desarrollo de sitios web modernos a medida y configuración de correos corporativos profesionales.',
  },
];

export function ServicesSection() {
  return (
    <section className={styles.section} id="servicios" aria-labelledby="services-title">
      <div className={styles.container}>
        <p className={styles.eyebrow}>Nuestros servicios</p>
        <h2 className={styles.title} id="services-title">
          Soluciones tecnológicas para tu negocio
        </h2>
        <div className={styles.grid} id="catalogo">
          {services.map(({ id, ...service }) => (
            <ServiceCard id={id} key={id} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}
