import { Navbar } from './components/Navbar/Navbar';
import { Hero } from './components/Hero/Hero';
import { ServicesSection } from './components/ServicesSection/ServicesSection';
import { BrandsBanner } from './components/BrandsBanner/BrandsBanner';
import { Footer } from './components/Footer/Footer';
import { FloatingContact } from './components/FloatingContact/FloatingContact';
import styles from './App.module.css';

function App() {
  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <Hero />
        <ServicesSection />
        <BrandsBanner />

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
      <Footer />
      <FloatingContact />
    </>
  );
}

export default App;
