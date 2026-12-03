import type { ReactNode } from 'react';
import { ServiceCard } from '../ServiceCard/ServiceCard';
import styles from './ServicesSection.module.css';

interface Service {
  id: string;
  title: string;
  description: ReactNode;
  icon: ReactNode;
  benefits: string[];
}

const services: Service[] = [
  {
    id: 'seguridad-videovigilancia',
    title: 'Seguridad y Videovigilancia',
    description: (
      <>
        Instalación profesional de cámaras IP y analógicas <strong>Hikvision, HiLook y EZVIZ</strong>.
        Alarmas inteligentes <strong>Tuya Smart</strong> y control de acceso biométrico.
      </>
    ),
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h7A2.5 2.5 0 0 1 16 8.5v7a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 4 15.5z" />
        <path d="m16 10 4-2v8l-4-2" />
        <circle cx="10" cy="12" r="2" />
      </svg>
    ),
    benefits: ['Monitoreo desde tu celular 24/7', 'Visión nocturna a color'],
  },
  {
    id: 'redes',
    title: 'Redes y Conectividad',
    description: (
      <>
        Cableado estructurado, enlaces inalámbricos de largo alcance y optimización Wi-Fi con equipos{' '}
        <strong>MikroTik, Ubiquiti y TP-Link</strong> para hogares y empresas.
      </>
    ),
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="5" r="2.5" />
        <circle cx="5" cy="18" r="2.5" />
        <circle cx="19" cy="18" r="2.5" />
        <path d="m10.7 7.2-4.4 8.6m7-8.6 4.4 8.6M7.5 18h9" />
      </svg>
    ),
    benefits: ['Cobertura estable sin cortes', 'Soporte especializado para florícolas'],
  },
  {
    id: 'servicio-tecnico',
    title: 'Servicio Técnico y Soporte',
    description: (
      <>
        Mantenimiento preventivo y correctivo de computadoras, laptops e impresoras. Diagnóstico
        preciso, respaldo de datos y repuestos <strong>100% originales</strong>.
      </>
    ),
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="13" rx="2" />
        <path d="M8 21h8m-4-4v4m-1-12 2-2 2 2-2 2m-2-2 2 2" />
      </svg>
    ),
    benefits: ['Diagnóstico rápido y garantizado', 'Atención en taller y a domicilio'],
  },
  {
    id: 'diseno-web',
    title: 'Diseño Web y Correos Corporativos',
    description: (
      <>
        Desarrollo de páginas web modernas, responsivas y rápidas, junto con configuración de{' '}
        <strong>dominios propios y correos corporativos</strong> profesionales.
      </>
    ),
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18M7 6.5h.01M10 6.5h.01m1 6-2 2 2 2m4-4 2 2-2 2" />
      </svg>
    ),
    benefits: ['Imagen profesional para tu marca', 'Diseño adaptado a móviles'],
  },
];

export function ServicesSection() {
  return (
    <section className={styles.servicesSection} id="servicios" aria-labelledby="services-title">
      <div className={styles.container}>
        <p className={styles.eyebrow}>Nuestros servicios</p>
        <h2 className={styles.title} id="services-title">
          Soluciones tecnológicas para tu negocio
        </h2>
        <p className={styles.description}>
          Tecnología, seguridad y conectividad para impulsar el crecimiento de tu empresa.
        </p>
        <div className={styles.grid} id="catalogo">
          {services.map((service) => (
            <ServiceCard key={service.id} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}
