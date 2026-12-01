import { Navbar } from './components/Navbar/Navbar';
import { ServiceCard } from './components/ServiceCard/ServiceCard';
import styles from './App.module.css';

const services = [
  {
    title: 'Desarrollo web',
    description:
      'Creamos sitios y aplicaciones web accesibles, rápidos y adaptados a cada dispositivo.',
  },
  {
    title: 'Soluciones en la nube',
    description:
      'Diseñamos plataformas escalables para que tus servicios digitales crezcan contigo.',
  },
  {
    title: 'Automatización de procesos',
    description:
      'Simplificamos tareas y conectamos herramientas para que tu equipo trabaje mejor.',
  },
];

function App() {
  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <section className={styles.hero} id="inicio" aria-labelledby="hero-title">
          <div className={styles.content}>
            <p className={styles.eyebrow}>Innova Red</p>
            <h1 className={styles.heroTitle} id="hero-title">
              Tecnología que conecta y transforma.
            </h1>
            <p className={styles.heroDescription}>
              Soluciones digitales para impulsar las ideas y el crecimiento de tu organización.
            </p>
          </div>
        </section>

        <section className={styles.services} id="servicios" aria-labelledby="services-title">
          <div className={styles.content}>
            <p className={styles.eyebrow}>Nuestros servicios</p>
            <h2 className={styles.sectionTitle} id="services-title">
              Innovación para avanzar
            </h2>
            <div className={styles.serviceGrid}>
              {services.map((service) => (
                <ServiceCard key={service.title} {...service} />
              ))}
            </div>
          </div>
        </section>

        <section className={styles.textSection} id="nosotros" aria-labelledby="about-title">
          <div className={styles.content}>
            <h2 className={styles.sectionTitle} id="about-title">
              Tecnología con propósito
            </h2>
            <p>
              En Innova Red acompañamos a nuestros clientes a convertir sus retos en soluciones
              tecnológicas claras y sostenibles.
            </p>
          </div>
        </section>

        <section className={styles.contact} id="contacto" aria-labelledby="contact-title">
          <div className={styles.content}>
            <h2 className={styles.sectionTitle} id="contact-title">
              Hablemos de tu próximo proyecto
            </h2>
            <p>Conversemos sobre cómo la tecnología puede ayudarte a alcanzar tus objetivos.</p>
          </div>
        </section>
      </main>
    </>
  );
}

export default App;
