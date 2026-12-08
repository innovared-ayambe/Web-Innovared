import { Navbar } from './components/Navbar/Navbar';
import { Hero } from './components/Hero/Hero';
import { ServicesSection } from './components/ServicesSection/ServicesSection';
import { CorporateSolutions } from './components/CorporateSolutions/CorporateSolutions';
import { BrandsBanner } from './components/BrandsBanner/BrandsBanner';
import { LocationSection } from './components/LocationSection/LocationSection';
import { Footer } from './components/Footer/Footer';
import { FloatingContact } from './components/FloatingContact/FloatingContact';
import { About } from './pages/About/About';
import { Installations } from './pages/Installations/Installations';
import { Networks } from './pages/Networks/Networks';
import { TechSupport } from './pages/TechSupport/TechSupport';
import styles from './App.module.css';

function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';

  return (
    <>
      <Navbar />
      <main className={styles.main}>
        {currentPath === '/nosotros' ? (
          <About />
        ) : currentPath === '/instalaciones' ? (
          <Installations />
        ) : currentPath === '/redes' ? (
          <Networks />
        ) : currentPath === '/servicio-tecnico' ? (
          <TechSupport />
        ) : (
          <>
            <Hero />
            <ServicesSection />
            <CorporateSolutions />
            <BrandsBanner />
            <section className={styles.contact} id="contacto" aria-labelledby="contact-title">
              <div className={styles.content}>
                <h2 className={styles.sectionTitle} id="contact-title">
                  Hablemos de tu próximo proyecto
                </h2>
                <p>Conversemos sobre cómo la tecnología puede ayudarte a alcanzar tus objetivos.</p>
              </div>
            </section>
            <LocationSection />
          </>
        )}
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}

export default App;
